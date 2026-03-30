# WellnessSync AI 🧘‍♂️

**Professional Doctor-Led AI Wellness Portal**

WellnessSync AI is a production-ready healthcare application designed to bridge the gap between clinical guidance and daily patient recovery. Unlike generic AI bots, WellnessSync AI is strictly grounded in doctor-provided instructions, ensuring a safe and clinically-aligned recovery path for every patient.

---

## ✨ Key Features

### 👨‍⚕️ Doctor Portal
- **Precision Data Entry**: Clinicians can input specific Condition(s), Mandatory Restrictions (e.g., No caffeine, No heavy exercise), and detailed Care Plans.
- **Stateless Analysis**: Every instruction is versioned and persisted in a secure SQLite database.

### 🧘 Patient Dashboard
- **Daily AI Guidance**: Patients receive structured, high-legibility advice generated strictly from their doctor's latest notes.
- **Clinical Chatbot (Wellness Ally)**: A modern, Tidio-style floating widget that provides 24/7 support. It cites the doctor's specific restrictions when answering patient questions.
- **Healthcare Theme**: A clean, high-contrast light theme optimized for clinical legibility and patient comfort.

### 🧠 AI Orchestration
- **Doctor-First Logic**: The AI is constrained to never contradict the clinician.
- **Safety Alerts**: Automatic detection of high-risk scenarios with immediate instructions to contact professionals.

---

## 🛠️ Technology Stack

- **Backend**: FastAPI (Python), SQLAlchemy (ORM), Pydantic (Validation).
- **Frontend**: React.js, Vite, Lucide Icons, Vanilla CSS (Healthcare-Grade).
- **Database**: SQLite (SQL-persistent storage).
- **AI Engine**: OpenAI GPT-4o.

---

## 🚀 Quick Start

### 1. Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
```
Create a `.env` file in the `backend/` directory:
```env
OPENAI_API_KEY=your_key_here
```
Run the server:
```bash
python -m uvicorn main:app --reload
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

---

## ⚖️ Safety & Disclaimer
WellnessSync AI is a **clinical guidance assistant** and NOT a medical diagnostic tool. All guidance is based on the input provided by the patient's attending physician. If you are in immediate distress, please contact emergency services or your healthcare provider directly.

---

© 2026 WellnessSync AI. Healthcare-Grade Clinical Guidance.
