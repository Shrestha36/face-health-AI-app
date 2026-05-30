# Face Health AI

AI-powered facial skin health analysis platform built using React, Flask, PostgreSQL, TensorFlow, and Groq AI.

Users can upload a facial image, receive AI-powered skin condition predictions, view severity analysis, get personalized skincare recommendations, export reports, and access historical scan data.

---

## Features

### AI Skin Analysis
- Upload facial images
- TensorFlow-powered skin condition detection
- Confidence-based predictions
- Severity classification

### Smart Recommendations
- AI-generated skincare recommendations
- Personalized guidance based on detected conditions
- Severity-aware suggestions

### Scan History
- Complete scan history tracking
- View previous analyses
- Scan detail modal
- PDF report generation
- Share functionality

### Dashboard Analytics
- Total scans
- Top detected condition
- Prediction confidence
- Conditions found

### AI Assistant
- Groq-powered skincare assistant
- Interactive chat interface
- Skin-care related Q&A

### Reporting
- PDF report export
- Historical analysis tracking

---

## Screenshots

### Dashboard

Add dashboard screenshot here

```md
![Dashboard](screenshots/dashboard.png)
```

### Scan Results

```md
![Results](screenshots/results.png)
```

### Scan History

```md
![History](screenshots/history.png)
```

### AI Assistant

```md
![Chat Assistant](screenshots/chat.png)
```

---

## Tech Stack

### Frontend

- React
- Styled Components
- React Icons
- Vite

### Backend

- Flask
- Flask-CORS
- PostgreSQL
- psycopg2

### Machine Learning

- TensorFlow / Keras
- OpenCV
- NumPy

### AI Integration

- Groq API

---

## Project Structure

```text
face-health-app
│
├── backend
│   ├── app.py
│   ├── database.py
│   ├── requirements.txt
│
├── frontend
│   ├── src
│   ├── package.json
│
├── ml_model
│   ├── dataset
│   ├── train_model.py
│   ├── face_detector.py
│   └── class_names.json
│
└── README.md
```

---

## How It Works

1. User uploads a facial image.
2. Backend performs face detection.
3. TensorFlow model predicts skin conditions.
4. Confidence scores are generated.
5. Severity level is calculated.
6. Groq AI generates recommendations.
7. Results are stored in PostgreSQL.
8. Scan history becomes available for future review.

---

## Installation

### Clone Repository

```bash
git clone https://github.com/Shrestha36/face-health-AI-app.git
```

```bash
cd face-health-AI-app
```

---

### Backend Setup

```bash
cd backend
```

Create virtual environment:

```bash
python3 -m venv venv
```

Activate:

```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run:

```bash
python app.py
```

---

### Frontend Setup

```bash
cd frontend
```

Install:

```bash
npm install
```

Run:

```bash
npm run dev
```

---

## Environment Variables

Create `.env` inside backend:

```env
GROQ_API_KEY=your_api_key_here
DATABASE_URL=your_database_url
```

---

## Database

PostgreSQL is used for:

- User scans
- Prediction history
- Recommendations
- Severity information

---

## Key Features Implemented

- Face Detection
- Skin Condition Classification
- AI Recommendation Engine
- Scan History
- PDF Export
- Scan Details Modal
- Dark Mode
- Responsive Dashboard
- Groq AI Assistant

---

## Future Enhancements

- User Authentication
- Multi-user Support
- Cloud Storage
- Advanced Analytics
- Mobile Application
- Skin Progress Tracking
- Doctor Consultation Integration

---

## Author

**Shrestha Goswami**

Frontend / Full-Stack Software Engineer

LinkedIn:
https://www.linkedin.com/in/shrestha-goswami-734b1b209/

GitHub:
https://github.com/Shrestha36
