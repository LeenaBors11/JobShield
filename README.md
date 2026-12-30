# 🛡️ JobShield — AI-Powered Job Fraud Detection

JobShield is a full-stack web application designed to help job seekers identify potentially fraudulent job postings using AI-powered classification and keyword-based risk analysis.

## 🌐 Live Demo

- Frontend: https://jobshield-frontend-y4sh.onrender.com
- Backend: https://jobshield-emp3.onrender.com
- API Documentation: https://jobshield-emp3.onrender.com/docs

## 🎯 Project Objective

To help job seekers identify suspicious job postings, recognize potential fraud indicators, and make more informed decisions before applying for jobs.

## ✨ Features

- User registration and authentication
- Job posting fraud detection
- Hybrid AI and keyword-based analysis
- Fraud risk score from 0 to 100
- Low, Medium and High risk classification
- Fraud indicators and safety recommendations
- AI model prediction and confidence scores
- Keyword-based fallback when AI is unavailable
- Personal analysis history
- Search and filter functionality
- Interactive dashboard and charts
- PDF report generation
- Responsive user interface
- Protected routes and authenticated APIs
- API rate limiting and input validation
- Centralized error handling and logging

## 🛠️ Technology Stack

### Frontend

- React.js
- Vite
- JavaScript
- Tailwind CSS
- React Router
- Lucide React
- Recharts
- jsPDF

### Backend

- Python
- FastAPI
- Uvicorn
- Pydantic
- HTTPX

### Database and Authentication

- Supabase
- PostgreSQL
- Row Level Security
- Supabase Authentication

### Artificial Intelligence

- Hugging Face Transformers
- PyTorch
- Pretrained DistilBERT classification model
- Keyword-based fraud detection

Model: rehan-ml/scamshield-scam-detector

### Development and Deployment

- Git
- GitHub
- Jira
- VS Code
- Render

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Supabase Authentication]
    B --> D[FastAPI Backend]
    D --> C
    D --> E[Keyword Detection]
    D --> F[Hugging Face AI Model]
    E --> G[Hybrid Risk Analysis]
    F --> G
    G --> H[Supabase Database]
    G --> B
    H --> B
    B --> I[Dashboard and PDF Reports]
```

## ⚙️ How It Works

1. The user registers or logs into JobShield.
2. The user enters job posting details.
3. The frontend sends an authenticated request to FastAPI.
4. The keyword detector identifies suspicious patterns.
5. The pretrained AI model classifies the job description.
6. The hybrid detector calculates the final risk score.
7. The application displays risk indicators and recommendations.
8. The analysis is saved in Supabase.
9. Users can view their history, dashboard and download reports.

## 📊 Risk Classification

| Risk Score | Risk Level |
|------------|------------|
| 0–30 | Low Risk |
| 31–69 | Medium Risk |
| 70–100 | High Risk |

## 📁 Project Structure

```text
JobShield/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── lib/
│   │   ├── pages/
│   │   ├── services/
│   │   └── utils/
│   ├── .env.example
│   └── package.json
├── backend/
│   ├── core/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── tests/
│   ├── main.py
│   ├── .env.example
│   └── requirements.txt
└── README.md
```

## 🚀 Local Installation

### 1. Clone the repository

```bash
git clone https://github.com/LeenaBors11/JobShield.git
cd JobShield
```

### 2. Configure the frontend

```bash
cd frontend
npm install
```

Create a `.env.local` file using `.env.example`.

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_publishable_key
VITE_API_URL=http://127.0.0.1:8000
```

Start the frontend:

```bash
npm run dev
```

### 3. Configure the backend

Open another terminal from the project root.

```bash
cd backend
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
python -m pip install -r requirements.txt
```

Create a `.env` file using `.env.example` and configure the required Supabase and Hugging Face settings.

Ensure the pretrained model is available locally or enable model downloading through the supported configuration.

Start the backend:

```bash
python -m uvicorn main:app --reload
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | / | API welcome message |
| GET | /health | Backend health check |
| POST | /api/analyze | Authenticated job fraud analysis |
| GET | /docs | Interactive API documentation |

## 🔒 Security

- Supabase authentication
- Bearer token verification
- Row Level Security
- Protected frontend routes
- API rate limiting
- Request validation
- Environment variable management
- Configured CORS origins
- Centralized exception handling

## 🧪 Testing

- Authentication testing
- API endpoint testing
- Input validation testing
- Keyword detection testing
- AI model testing
- Hybrid analysis testing
- Fallback mechanism testing
- Dashboard and history testing
- PDF report testing
- Production deployment testing

## ☁️ Deployment

The frontend is deployed as a Render Static Site.

The FastAPI backend is deployed as a Render Web Service.

Supabase provides cloud database and authentication services.

The free backend instance may experience cold-start delays and resource limitations.

## ⚠️ Disclaimer

JobShield provides an automated risk assessment and does not guarantee that a job posting is genuine or fraudulent.

Risk scores and AI confidence values should not be interpreted as verified fraud probabilities.

Users should independently verify companies, recruiters and job offers before sharing personal information or making payments.

## 🔮 Future Enhancements

- Company verification
- Job portal integration
- Browser extension
- Multilingual fraud detection
- Fraud reporting system
- Improved AI model evaluation
- Email and SMS alerts

## 👩‍💻 Developer

**Leena Borse**

Bachelor of Engineering — Automation and Robotics Engineering

GitHub: https://github.com/LeenaBors11

## 📌 Project Status

Developed, tested and deployed.

Built as a full-stack AI-powered portfolio project.
