# 🛡️ JobShield — AI-Powered Job Fraud Detection

JobShield is a full-stack AI-powered web application designed to help job seekers identify potentially fraudulent job postings before applying.

The application combines AI-based text classification and keyword-based fraud detection to generate risk assessments, identify suspicious indicators, and provide safety recommendations.

## 🌐 Live Demo

- Frontend: https://jobshield-frontend-y4sh.onrender.com
- Backend: https://jobshield-emp3.onrender.com
- API Documentation: https://jobshield-emp3.onrender.com/docs
- GitHub: https://github.com/LeenaBors11/JobShield

## 🎯 Project Objectives

- Identify potentially fraudulent job postings.
- Protect job seekers from common recruitment scams.
- Provide fraud risk scores and safety recommendations.
- Maintain personal job analysis history.
- Provide interactive dashboards and downloadable reports.

## ✨ Key Features

### Authentication
- User registration and login
- Supabase authentication
- Protected routes
- Secure session management

### Job Fraud Detection
- Job title and company information
- Job description analysis
- Optional job posting URL
- Keyword-based fraud detection
- Pretrained AI model integration
- Hybrid fraud risk assessment
- Keyword fallback when AI is unavailable
- Low, Medium and High risk classification
- Fraud indicators and safety recommendations

### Dashboard
- Total job analyses
- Risk distribution
- Average risk score
- High-risk percentage
- Interactive charts
- Analysis trends
- AI analysis insights

### Analysis History
- View previous analyses
- Search and filter records
- View detailed analysis results
- Delete analysis records
- Download PDF reports

### Security
- JWT authentication
- Supabase Row Level Security
- API rate limiting
- Input validation
- CORS configuration
- Environment variable management
- Exception handling
- Request logging

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript |
| Styling | Tailwind CSS |
| Icons | Lucide React |
| Backend | Python, FastAPI |
| Database | Supabase, PostgreSQL |
| Authentication | Supabase Auth |
| Artificial Intelligence | Hugging Face, Transformers, PyTorch |
| Data Visualization | Recharts |
| PDF Reports | jsPDF |
| Deployment | Render |
| Version Control | Git, GitHub |
| Project Management | Jira |

## 🧠 AI Model

JobShield uses the pretrained Hugging Face model:

`rehan-ml/scamshield-scam-detector`

The application combines model predictions with keyword-based fraud detection rules.

The hybrid detection system provides:

- Keyword risk score
- AI risk score
- Overall fraud risk score
- Risk classification
- Fraud indicators
- Safety recommendations

If the AI service is unavailable, the application can fall back to keyword-based detection.

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Supabase Authentication]
    B --> D[FastAPI Backend]
    D --> E[Keyword Fraud Detector]
    D --> F[Hugging Face AI Model]
    E --> G[Hybrid Fraud Detection]
    F --> G
    G --> H[Risk Assessment]
    H --> I[Supabase Database]
    H --> B
    I --> B
    B --> J[Dashboard and PDF Reports]
```

## 📂 Project Structure

```text
JobShield/
├── backend/
│   ├── core/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── tests/
│   ├── main.py
│   ├── requirements.txt
│   ├── .env.example
│   └── .gitignore
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── lib/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   ├── .env.example
│   └── .gitignore
│
├── .gitignore
└── README.md
```

## ⚙️ Local Installation

### 1. Clone the repository

```bash
git clone https://github.com/LeenaBors11/JobShield.git
cd JobShield
```

### 2. Backend setup

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
```

Create a `.env` file using `.env.example` and configure the required environment variables.

Prepare the pretrained AI model using the model setup configuration before running AI analysis.

Start the backend:

```bash
python -m uvicorn main:app --reload
```

Backend URL:

http://127.0.0.1:8000

### 3. Frontend setup

Open a separate terminal from the project root.

```bash
cd frontend
npm install
```

Create a `.env.local` file:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_publishable_key
VITE_API_URL=http://127.0.0.1:8000
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

http://localhost:5173

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | API welcome message |
| GET | /health | Backend health check |
| POST | /api/analyze | Analyze a job posting |
| GET | /docs | Swagger API documentation |

The analysis endpoint requires authentication.

## 🗄️ Database

Supabase PostgreSQL is used to store job analysis records.

The job_analyses table stores:

- User ID
- Job title
- Company name
- Job URL
- Job description
- Fraud risk score
- Risk level
- Fraud indicators
- Safety recommendations
- Analysis method
- Keyword score
- AI score
- AI prediction
- Creation date

Row Level Security restricts access to users' own analysis records.

## 🧪 Testing

The project was tested for:

- User authentication
- Job analysis functionality
- Fraud risk classification
- Database integration
- Dashboard functionality
- Analysis history
- PDF report generation
- Error handling
- Input validation
- API rate limiting
- Production integration

## 🚀 Deployment

The application is deployed on Render.

- React frontend: Render Static Site
- FastAPI backend: Render Web Service
- Database and authentication: Supabase

The free backend instance may experience cold-start delays after inactivity.

## 📋 Project Management

Jira was used to manage the development lifecycle.

The project was completed using a 14-day development roadmap covering frontend development, backend integration, AI integration, security, testing and deployment.

## ⚠️ Disclaimer

JobShield provides an automated fraud risk assessment based on submitted job details.

The risk score is not a verified probability of fraud. The application cannot guarantee that a job posting is genuine or fraudulent.

Users should independently verify employers and job opportunities before sharing personal information or making payments.

## 🔮 Future Enhancements

- Browser extension for job posting analysis
- Automated company verification
- Job portal integration
- Multilingual fraud detection
- Improved AI model evaluation
- Email notifications
- Community-based scam reporting

## 👩‍💻 Developer

**Leena Borse**

Bachelor of Engineering in Automation and Robotics Engineering

Skills: Python, SQL, React.js, JavaScript and Data Analysis.

GitHub: https://github.com/LeenaBors11

## 📌 Project Status

Developed, tested and deployed.

Built as a full-stack AI-powered portfolio project.
