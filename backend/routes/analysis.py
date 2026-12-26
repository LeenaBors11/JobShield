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

    # Get authenticated user
    user_id = user["id"]

    # Check API rate limit
    analysis_rate_limiter.check(user_id)

    # Perform keyword-based analysis
    keyword_result = detect_fraud(job_data)

    # Perform hybrid AI analysis
    result = await run_in_threadpool(
        detect_hybrid_fraud,
        job_data.jobDescription,
        keyword_result
    )

    # Validate analysis result
    validated_result = JobAnalysisResponse(
        **result
    )

    # Save analysis to Supabase
    await save_analysis(
        user_id=user_id,
        job_data=job_data.model_dump(),
        result=validated_result.model_dump()
    )

    return validated_result