
from fastapi import APIRouter, Depends
from starlette.concurrency import run_in_threadpool

from models.schemas import (
    JobAnalysisRequest,
    JobAnalysisResponse
)

from core.auth import get_current_user
from core.rate_limiter import analysis_rate_limiter

from services.fraud_detector import detect_fraud
from services.hybrid_detector import detect_hybrid_fraud
from services.database_service import save_analysis


router = APIRouter(
    prefix="/api",
    tags=["Job Analysis"]
)


@router.post(
    "/analyze",
    response_model=JobAnalysisResponse
)
async def analyze_job(
    job_data: JobAnalysisRequest,
    user: dict = Depends(get_current_user)
):

    # Step 1: Get authenticated user ID
    user_id = user["id"]

    # Step 2: Check API rate limit
    analysis_rate_limiter.check(user_id)

    # Step 3: Generate keyword-based result
    keyword_result = detect_fraud(job_data)

    # Step 4: Generate hybrid AI result
    result = await run_in_threadpool(
        detect_hybrid_fraud,
        job_data.jobDescription,
        keyword_result
    )

    # Step 5: Validate the analysis result
    validated_result = JobAnalysisResponse(**result)

    # Step 6: Save result to Supabase
    await save_analysis(
        user_id=user_id,
        job_data=job_data.model_dump(),
        result=validated_result.model_dump()
    )

    # Step 7: Return result to frontend
    return validated_result
