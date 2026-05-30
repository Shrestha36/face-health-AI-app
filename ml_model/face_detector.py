import cv2        # OpenCV for image processing
import numpy as np
from PIL import Image

# Load OpenCV's built-in face detector
# This file comes with OpenCV — no download needed
face_cascade = cv2.CascadeClassifier(
    cv2.data.haarcascades + 'haarcascade_frontalface_default.xml'
)

def detect_and_crop_face(image_path):
    """
    Takes an image path, detects the face,
    and returns a cropped 224x224 face image.
    """
    # Read the image
    img = cv2.imread(image_path)

    if img is None:
        raise ValueError(f"Could not load image: {image_path}")

    # Convert to grayscale (face detection works better)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

    # Detect faces in the image
    faces = face_cascade.detectMultiScale(
        gray,
        scaleFactor=1.1,   # how much image is reduced each pass
        minNeighbors=5,    # how many neighbours each rect should have
        minSize=(30, 30)    # minimum face size to detect
    )

    if len(faces) == 0:
        raise ValueError("No face detected in the image")

    # Take the first (largest) face found
    x, y, w, h = faces[0]

    # Draw a green rectangle around it (for testing)
    cv2.rectangle(img, (x, y), (x+w, y+h), (0, 255, 0), 2)
    cv2.imwrite('detected_face_preview.jpg', img)

    # Crop just the face and resize to 224x224
    # (224x224 is what our AI model expects)
    face_crop = img[y:y+h, x:x+w]
    face_resized = cv2.resize(face_crop, (224, 224))

    return face_resized

# Test it — run: python face_detector.py
if __name__ == '__main__':
    import sys
    path = sys.argv[1] if len(sys.argv) > 1 else 'test.jpg'
    face = detect_and_crop_face(path)
    print(f"Face detected! Shape: {face.shape}")
    print("Saved preview to detected_face_preview.jpg")