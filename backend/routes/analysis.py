
from fastapi import APIRouter

from models.schemas import (
    JobAnalysisRequest,
    JobAnalysisResponse
)

from services.fraud_detector import detect_fraud


router = APIRouter(
    prefix="/api",
    tags=["Job Analysis"]
)


@router.post(
    "/analyze",
    response_model=JobAnalysisResponse
)
def analyze_job(job_data: JobAnalysisRequest):

    result = detect_fraud(job_data)

    return JobAnalysisResponse(**result)
