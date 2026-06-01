from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from dotenv import load_dotenv
import tensorflow as tf
import numpy as np
import cv2
import os
import json
import sys
import traceback
import requests
from datetime import timedelta
from flask_jwt_extended import (
    JWTManager,
    create_access_token,
    jwt_required,
    get_jwt_identity
)
import bcrypt

load_dotenv()

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions"
GROQ_MODEL   = "llama-3.1-8b-instant"

from database import get_connection

BASE_DIR      = os.path.dirname(os.path.abspath(__file__))
ML_MODEL_PATH = os.path.join(BASE_DIR, "../ml_model")
sys.path.append(ML_MODEL_PATH)

from face_detector import detect_and_crop_face

app = Flask(__name__)
CORS(
    app,
    resources={r"/*": {"origins": "*"}},
    methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization"],
    supports_credentials=False,
    max_age=600
)
app.config["JWT_ACCESS_TOKEN_EXPIRES"] = timedelta(days=1)
app.config["JWT_SECRET_KEY"] = "face-health-app-secret-key"

jwt = JWTManager(app)

# =========================================================
# CONFIG
# =========================================================

UPLOAD_FOLDER = os.path.join(BASE_DIR, "uploads")
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

MODEL_PATH   = os.path.join(ML_MODEL_PATH, "face_health_model.h5")
CLASSES_PATH = os.path.join(ML_MODEL_PATH, "class_names.json")

# =========================================================
# LOAD TENSORFLOW MODEL
# =========================================================

model = tf.keras.models.load_model(MODEL_PATH)
with open(CLASSES_PATH) as f:
    CLASS_NAMES = json.load(f)

print("Model loaded. Detects:", CLASS_NAMES)
print("Groq API key loaded:", "YES" if GROQ_API_KEY else "NO — check your .env file")

# =========================================================
# AI PREDICTION
# =========================================================

def predict_condition(image_path):
    try:
        img = detect_and_crop_face(image_path)
    except Exception as e:
        print("Face detection failed:", e)
        img = cv2.imread(image_path)
        if img is None:
            raise ValueError("Could not load image")
        img = cv2.resize(img, (224, 224))

    img = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    img = img / 255.0
    img = np.expand_dims(img, axis=0)

    preds = model.predict(img)[0]
    results = [
        {"condition": CLASS_NAMES[i], "confidence": round(float(preds[i]) * 100, 2)}
        for i in range(len(CLASS_NAMES))
    ]
    results.sort(key=lambda x: x["confidence"], reverse=True)
    return results

# =========================================================
# RECOMMENDATION ENGINE
# =========================================================

def generate_recommendations(condition, confidence):
    severity = "low"
    if confidence >= 85:
        severity = "high"
    elif confidence >= 60:
        severity = "moderate"

    recommendation_map = {
        "acne": {
            "low":      ["Use a gentle cleanser twice daily", "Avoid touching your face", "Apply lightweight moisturizer"],
            "moderate": ["Use salicylic acid face wash", "Reduce oily skincare products", "Maintain proper hydration"],
            "high":     ["Consult a dermatologist", "Avoid harsh exfoliation", "Use prescribed acne treatment if needed"]
        },
        "dark_circles": {
            "low":      ["Improve sleep consistency", "Stay hydrated", "Reduce eye strain"],
            "moderate": ["Apply vitamin C eye cream", "Use cold compress", "Maintain healthy diet"],
            "high":     ["Consult a dermatologist", "Check for allergies or fatigue", "Use dermatologist-approved eye serum"]
        },
        "redness": {
            "low":      ["Avoid hot water on face", "Use gentle skincare", "Apply moisturizer"],
            "moderate": ["Use calming skincare products", "Avoid harsh exfoliants", "Apply SPF daily"],
            "high":     ["Consult dermatologist immediately", "Avoid active acids", "Use anti-inflammatory skincare"]
        },
        "normal": {
            "low": ["Maintain current skincare routine", "Apply sunscreen daily", "Stay hydrated"]
        }
    }
    recs = recommendation_map.get(condition, {}).get(severity, ["Consult dermatologist for guidance"])
    return {"severity": severity, "recommendations": recs}

# =========================================================
# GROQ HELPER
# =========================================================

def call_groq(system_prompt, user_message):
    if not GROQ_API_KEY:
        return "GROQ_API_KEY is missing. Add it to your backend/.env file."

    headers = {
        "Authorization": "Bearer " + GROQ_API_KEY,
        "Content-Type":  "application/json"
    }
    body = {
        "model": GROQ_MODEL,
        "max_tokens": 400,
        "temperature": 0.7,
        "messages": [
            {"role": "system", "content": system_prompt},
            {"role": "user",   "content": user_message}
        ]
    }
    response = requests.post(GROQ_API_URL, headers=headers, json=body, timeout=15)
    if response.status_code != 200:
        raise Exception("Groq error " + str(response.status_code) + ": " + response.text)
    return response.json()["choices"][0]["message"]["content"]

# =========================================================
# ROUTE: HEALTH CHECK
# =========================================================

@app.route("/")
def home():
    return jsonify({"status": "Face Health API is running", "ai_provider": "Groq", "model": GROQ_MODEL})

@app.route("/register", methods=["POST"])
def register():

    data = request.get_json()

    name = data.get("name")
    email = data.get("email")
    password = data.get("password")

    if not all([name, email, password]):
        return jsonify({
            "error": "Missing fields"
        }), 400

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        """
        SELECT id
        FROM users
        WHERE email=%s
        """,
        (email,)
    )

    existing_user = cursor.fetchone()

    if existing_user:
        return jsonify({
            "error": "Email already exists"
        }), 409

    password_hash = bcrypt.hashpw(
        password.encode(),
        bcrypt.gensalt()
    ).decode()

    cursor.execute(
        """
        INSERT INTO users
        (
            name,
            email,
            password_hash
        )
        VALUES (%s,%s,%s)
        """,
        (
            name,
            email,
            password_hash
        )
    )

    conn.commit()

    cursor.close()
    conn.close()

    return jsonify({
        "message": "User created"
    }), 201

@app.route("/login", methods=["POST"])
def login():

    data = request.get_json()

    email = data.get("email")
    password = data.get("password")

    conn = get_connection()

    cursor = conn.cursor()

    cursor.execute(
        """
        SELECT
            id,
            name,
            email,
            password_hash
        FROM users
        WHERE email=%s
        """,
        (email,)
    )

    user = cursor.fetchone()

    cursor.close()
    conn.close()

    if not user:
        return jsonify({
            "error": "Invalid credentials"
        }), 401

    stored_hash = user[3]

    valid_password = bcrypt.checkpw(
        password.encode(),
        stored_hash.encode()
    )

    if not valid_password:
        return jsonify({
            "error": "Invalid credentials"
        }), 401

    token = create_access_token(
        identity=str(user[0])
    )

    return jsonify({
        "token": token,
        "user": {
            "id": user[0],
            "name": user[1],
            "email": user[2]
        }
    })

@app.route("/uploads/<path:filename>")
def uploaded_file(filename):
    # filename will be e.g. "scan_1_7.jpg"
    # UPLOAD_FOLDER is the absolute path to backend/uploads/
    return send_from_directory(UPLOAD_FOLDER, filename)

@app.route("/analyze", methods=["POST"])
@jwt_required()
def analyze():
    if "image" not in request.files:
        return jsonify({"error": "No image provided"}), 400

    file    = request.files["image"]
    user_id = get_jwt_identity()

    filename  = "scan_" + str(user_id) + "_" + str(len(os.listdir(UPLOAD_FOLDER))) + ".jpg"
    save_path = os.path.join(UPLOAD_FOLDER, filename)
    file.save(save_path)

    try:
        predictions   = predict_condition(save_path)
        top_condition = predictions[0]
        ai_data       = generate_recommendations(top_condition["condition"], top_condition["confidence"])

        conn = get_connection()
        cur  = conn.cursor()

        # ── KEY FIX: store only "uploads/<filename>" in DB ──
        # This makes it consistent and easy to build URLs from
        db_image_path = "uploads/" + filename

        cur.execute(
            "INSERT INTO scans (user_id, image_path) VALUES (%s, %s) RETURNING id",
            (user_id, db_image_path)
        )
        scan_id = cur.fetchone()[0]

        for pred in predictions:
            cur.execute(
                "INSERT INTO results (scan_id, condition, confidence) VALUES (%s, %s, %s)",
                (scan_id, pred["condition"], pred["confidence"])
            )

        conn.commit()
        cur.close()
        conn.close()

        return jsonify({
            "scan_id":         scan_id,
            "top_condition":   top_condition,
            "predictions":     predictions,
            "severity":        ai_data["severity"],
            "recommendations": ai_data["recommendations"],
            # Return the full image URL so React can display it immediately
            "image_url":       "http://127.0.0.1:8000/" + db_image_path
        })

    except Exception as e:
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500

@app.route("/history", methods=["GET"])
@jwt_required()
def history():

    user_id = get_jwt_identity()

    conn = get_connection()
    cur = conn.cursor()

    cur.execute("""
        SELECT id, image_path, scanned_at
        FROM scans
        WHERE user_id = %s
        ORDER BY scanned_at DESC
    """, (user_id,))

    scans = cur.fetchall()

    history_data = []

    for scan in scans:

        scan_id = scan[0]
        image_path = scan[1]

        cur.execute("""
            SELECT condition, confidence
            FROM results
            WHERE scan_id = %s
            ORDER BY confidence DESC
        """, (scan_id,))

        predictions = cur.fetchall()

        prediction_list = [
            {
                "condition": p[0],
                "confidence": float(p[1])
            }
            for p in predictions
        ]

        top_condition = (
            prediction_list[0]
            if prediction_list
            else None
        )

        ai_data = {
            "severity": "low",
            "recommendations": []
        }

        if top_condition:
            ai_data = generate_recommendations(
                top_condition["condition"],
                top_condition["confidence"]
            )

        if image_path:
            just_filename = os.path.basename(image_path)
            full_image_url = (
                f"http://127.0.0.1:8000/uploads/{just_filename}"
            )
        else:
            full_image_url = ""

        history_data.append({
            "id": scan_id,
            "image_path": image_path,
            "image_url": full_image_url,
            "scanned_at": str(scan[2]),
            "top_condition": top_condition,
            "predictions": prediction_list,
            "recommendations": ai_data["recommendations"],
            "severity": ai_data["severity"]
        })

    cur.close()
    conn.close()

    return jsonify({
        "scans": history_data
    })
# =========================================================
# ROUTE: GET SCAN DETAILS
# =========================================================

@app.route("/scan/<int:scan_id>")
def get_scan(scan_id):
    conn = get_connection()
    cur  = conn.cursor()
    cur.execute(
        "SELECT condition, confidence FROM results WHERE scan_id=%s ORDER BY confidence DESC",
        (scan_id,)
    )
    rows = cur.fetchall()
    cur.close()
    conn.close()
    return jsonify({
        "scan_id": scan_id,
        "results": [{"condition": r[0], "confidence": r[1]} for r in rows]
    })

# =========================================================
# ROUTE: DELETE SCAN
# =========================================================

@app.route("/delete-scan/<int:scan_id>", methods=["DELETE"])
@jwt_required()
def delete_scan(scan_id):
    if request.method == "OPTIONS":
        res = jsonify({"status": "ok"})
        res.headers["Access-Control-Allow-Origin"]  = "*"
        res.headers["Access-Control-Allow-Methods"] = "DELETE, OPTIONS"
        res.headers["Access-Control-Allow-Headers"] = "Content-Type"
        return res, 200

    conn = get_connection()
    cur  = conn.cursor()
    try:
        cur.execute("DELETE FROM results WHERE scan_id = %s", (scan_id,))
        cur.execute("DELETE FROM scans WHERE id = %s", (scan_id,))
        conn.commit()
        return jsonify({"message": "Scan " + str(scan_id) + " deleted"})
    except Exception as e:
        conn.rollback()
        return jsonify({"error": str(e)}), 500
    finally:
        cur.close()
        conn.close()

# =========================================================
# ROUTE: DELETE ALL SCANS
# =========================================================

@app.route("/delete-all-scans", methods=["DELETE", "OPTIONS"])
def delete_all_scans():
    if request.method == "OPTIONS":
        res = jsonify({"status": "ok"})
        res.headers["Access-Control-Allow-Origin"]  = "*"
        res.headers["Access-Control-Allow-Methods"] = "DELETE, OPTIONS"
        res.headers["Access-Control-Allow-Headers"] = "Content-Type"
        return res, 200

    conn = get_connection()
    cur  = conn.cursor()
    try:
        cur.execute("DELETE FROM results")
        cur.execute("DELETE FROM scans")
        conn.commit()
        return jsonify({"message": "All scans deleted"})
    except Exception as e:
        conn.rollback()
        return jsonify({"error": str(e)}), 500
    finally:
        cur.close()
        conn.close()

# =========================================================
# ROUTE: AI CHAT
# =========================================================

@app.route("/chat", methods=["POST", "OPTIONS"])
def chat():
    if request.method == "OPTIONS":
        res = jsonify({"status": "ok"})
        res.headers["Access-Control-Allow-Origin"]  = "*"
        res.headers["Access-Control-Allow-Methods"] = "POST, OPTIONS"
        res.headers["Access-Control-Allow-Headers"] = "Content-Type"
        return res, 200

    try:
        data         = request.get_json()
        user_message = data.get("message", "").strip()
        scan_results = data.get("results", None)

        if not user_message:
            return jsonify({"reply": "No message provided"}), 400

        if scan_results:
            top         = scan_results.get("top_condition", {})
            predictions = scan_results.get("predictions", [])
            severity    = scan_results.get("severity", "unknown")
            scan_id     = scan_results.get("scan_id", "N/A")
            recs        = scan_results.get("recommendations", [])

            cond_lines = []
            for p in predictions:
                cond_lines.append("  - " + p.get("condition","").replace("_"," ").title() + ": " + str(p.get("confidence",0)) + "%")

            system_prompt = (
                "You are a helpful AI skincare assistant inside FaceScan AI.\n\n"
                "User's Scan #" + str(scan_id) + " results:\n"
                "- Top: " + top.get("condition","").replace("_"," ") + " (" + str(top.get("confidence",0)) + "%)\n"
                "- Severity: " + str(severity) + "\n"
                "- Conditions:\n" + "\n".join(cond_lines) + "\n"
                "- Recommendations:\n" + "\n".join(["  - " + r for r in recs]) + "\n\n"
                "Answer ANY question freely. Use scan data when relevant. Keep responses 3-5 sentences."
            )
        else:
            system_prompt = (
                "You are a helpful AI skincare assistant inside FaceScan AI. "
                "Answer any question freely. Encourage the user to run a scan for personalised advice."
            )

        reply = call_groq(system_prompt, user_message)
        return jsonify({"reply": reply})

    except Exception as e:
        traceback.print_exc()
        return jsonify({"reply": "Server error: " + str(e)}), 500

# =========================================================
# ROUTE: AI SUGGESTIONS (for chat chip buttons)
# =========================================================

@app.route("/suggestions", methods=["POST", "OPTIONS"])
def suggestions():
    if request.method == "OPTIONS":
        res = jsonify({"status": "ok"})
        res.headers["Access-Control-Allow-Origin"]  = "*"
        res.headers["Access-Control-Allow-Methods"] = "POST, OPTIONS"
        res.headers["Access-Control-Allow-Headers"] = "Content-Type"
        return res, 200

    try:
        data         = request.get_json()
        scan_results = data.get("results", None)

        if not scan_results:
            return jsonify({"suggestions": [
                "What is this app for?",
                "How does face scanning work?",
                "What skin conditions can you detect?",
                "How do I get the best scan results?"
            ]})

        top         = scan_results.get("top_condition", {})
        predictions = scan_results.get("predictions", [])
        severity    = scan_results.get("severity", "unknown")

        conds = ", ".join([
            p.get("condition","").replace("_"," ") + " at " + str(round(p.get("confidence",0))) + "%"
            for p in predictions
        ])

        system_prompt = "You generate short question suggestions. Return ONLY the questions, one per line, nothing else."
        user_message  = (
            "A user scanned their face. Results: " + conds + ". Severity: " + str(severity) + ".\n"
            "Generate exactly 4 short natural follow-up questions (under 8 words each).\n"
            "Mix skincare and general curiosity. No numbering, no bullets."
        )

        raw     = call_groq(system_prompt, user_message)
        qs      = [q.strip() for q in raw.split("\n") if len(q.strip()) > 5][:4]
        return jsonify({"suggestions": qs if len(qs) >= 2 else [
            "What causes " + top.get("condition","this").replace("_"," ") + "?",
            "How can I improve my skin?",
            "What products should I use?",
            "Should I see a dermatologist?"
        ]})

    except Exception as e:
        traceback.print_exc()
        return jsonify({"suggestions": [
            "What does my scan mean?",
            "How can I improve my skin?",
            "What products should I use?",
            "Should I see a dermatologist?"
        ]})

# =========================================================
# START SERVER
# =========================================================

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000, debug=True)