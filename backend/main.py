
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.analysis import router as analysis_router


# Create FastAPI application
app = FastAPI(
    title="JobShield API",
    description="Backend API for JobShield Job Fraud Detection System",
    version="1.0.0"
)


# Allowed frontend origins
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173"
]


# Configure CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type", "Authorization"]
)


# Root endpoint
@app.get("/")
def home():
    return {
        "message": "Welcome to JobShield API",
        "status": "running",
        "version": "1.0.0"
    }


# Health check endpoint
@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "JobShield Backend",
        "version": "1.0.0"
    }


# Register job analysis router
app.include_router(analysis_router)
