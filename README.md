# Hospital Equipment Failure Tracker 🏥

A comprehensive, full-stack application designed to track, manage, and analyze hospital equipment failures. The platform utilizes **Google Gemini AI** for advanced analysis of failure patterns and provides a chatbot interface for quick insights.

This system is built with core **HIPAA Technical Safeguards** in mind, including robust authentication and comprehensive audit logging to ensure the privacy and security of the system.

## 🌟 Key Features

*   **Dashboard & Analytics:** Real-time overview of equipment status, critical failure counts, and downtime analysis.
*   **Failure Tracking:** Log equipment issues, specify downtime, locations, and actions taken.
*   **Gemini AI Integration:** Get AI-driven insights on failure trends and chat directly with your data to discover patterns.
*   **HIPAA Compliant Safeguards:**
    *   **JWT Authentication:** Secure user registration and login.
    *   **Audit Logging:** Every action (Create, Update, Delete, Read) is permanently logged in the database tracking the exact User ID and timestamp.
*   **CSV Export:** Easily export failure data for external reporting.

## 💻 Tech Stack

*   **Backend:** FastAPI (Python), SQLAlchemy, SQLite
*   **Frontend:** React, Vite, Axios
*   **Security:** `passlib` (bcrypt password hashing), `python-jose` (JWT Tokens)
*   **AI Engine:** Google GenAI SDK

## 🚀 Setup & Installation

### 1. Backend Setup
Navigate to the `backend` directory and set up the Python environment:

```bash
cd backend
python -m venv venv
# Activate the virtual environment
# On Windows:
.\venv\Scripts\activate
# On Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

Start the backend server:
```bash
uvicorn app.main:app --reload
```
*(The backend will run on http://localhost:8000)*

### 2. Frontend Setup
Open a new terminal, navigate to the `frontend` directory:

```bash
cd frontend
npm install
npm run dev
```
*(The frontend will run on http://localhost:5173)*

### 3. Environment Configuration
Create a `.env` file in the `backend` directory (if it doesn't exist) to store your Gemini API key and secret key:
```env
GEMINI_API_KEY="your_api_key_here"
SECRET_KEY="a_very_secure_random_string_for_jwt_tokens"
```
*(You can also set the Gemini API Key directly through the Settings page in the web app).*

## ⚠️ Important Notes on HIPAA & Patient Data

While this application implements strict **technical safeguards** (Access Control and Audit Controls), HIPAA compliance is a broad legal framework. 
*   **Do not enter patient names or Protected Health Information (PHI)** into the equipment failure logs (e.g., the `action_taken` field) unless your organization has signed a Business Associate Agreement (BAA) with Google Cloud (Vertex AI) to ensure the AI analysis pipeline is legally compliant. 
*   For production deployment in a hospital, you must migrate the local SQLite database to an encrypted database solution (like AWS RDS PostgreSQL or GCP Cloud SQL) and ensure the application is served over HTTPS.
