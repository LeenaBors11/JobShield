import httpx

from fastapi import HTTPException
from core.config import settings
from core.logging_config import logger


def get_database_config():

    if not settings.SUPABASE_URL or not settings.SUPABASE_SECRET_KEY:
        raise HTTPException(
            status_code=503,
            detail="Database configuration is missing."
        )

    url = (
        f"{settings.SUPABASE_URL.rstrip('/')}"
        "/rest/v1/job_analyses"
    )

    headers = {
        "apikey": settings.SUPABASE_SECRET_KEY,
        "Content-Type": "application/json"
    }

    return url, headers


async def check_database_connection():

    url, headers = get_database_config()

    try:
        async with httpx.AsyncClient(timeout=15.0) as client:

            response = await client.get(
                url,
                headers=headers,
                params={
                    "select": "id",
                    "limit": 1
                }
            )

        if response.status_code == 200:
            logger.info("Supabase database connection successful")
            return True

        logger.error(
            "Database connection failed | Status: %s",
            response.status_code
        )

        return False

    except httpx.RequestError:

        logger.error("Unable to connect to Supabase database")
        return False


async def save_analysis(
    user_id: str,
    job_data: dict,
    result: dict
):

    url, headers = get_database_config()

    headers["Prefer"] = "return=representation"

    payload = {
        "user_id": user_id,
        "job_title": job_data["jobTitle"].strip(),
        "company_name": job_data["companyName"].strip(),
        "job_url": job_data.get("jobUrl") or None,
        "job_description": job_data["jobDescription"].strip(),

        "risk_score": result["score"],
        "risk_level": result["riskLevel"],
        "indicators": result["indicators"],
        "recommendations": result["recommendations"],

        "is_demo": result["isDemo"],
        "analysis_type": result["analysisType"],
        "keyword_score": result.get("keywordScore"),
        "ai_score": result.get("aiScore"),
        "ai_prediction": result.get("aiPrediction")
    }

    try:
        async with httpx.AsyncClient(timeout=15.0) as client:

            response = await client.post(
                url,
                headers=headers,
                json=payload
            )

    except httpx.RequestError:

        logger.error("Database connection failed during save")

        raise HTTPException(
            status_code=503,
            detail="Database service is unavailable."
        )

    if response.status_code != 201:

        logger.error(
            "Failed to save analysis | Status: %s",
            response.status_code
        )

        raise HTTPException(
            status_code=500,
            detail="Unable to save analysis."
        )

    try:
        data = response.json()

    except ValueError:

        raise HTTPException(
            status_code=500,
            detail="Invalid database response."
        )

    if not isinstance(data, list) or not data:

        raise HTTPException(
            status_code=500,
            detail="Unable to confirm saved analysis."
        )

    logger.info("Analysis saved successfully to Supabase")

    return data[0]