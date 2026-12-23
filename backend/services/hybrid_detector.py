
from services.huggingface_service import huggingface_service
from core.logging_config import logger


def get_risk_level(score):

    if score <= 30:
        return "Low Risk"

    elif score <= 69:
        return "Medium Risk"

    return "High Risk"


def detect_hybrid_fraud(job_description, keyword_result):

    if not isinstance(job_description, str):
        raise ValueError("Job description must be text.")

    if not job_description.strip():
        raise ValueError("Job description cannot be empty.")

    keyword_score = max(
        0,
        min(100, int(keyword_result["score"]))
    )

    indicators = list(
        keyword_result.get("indicators", [])
    )

    recommendations = list(
        keyword_result.get("recommendations", [])
    )

    try:

        ai_result = huggingface_service.predict(
            job_description
        )

        ai_score = ai_result["scamScore"]

        weighted_score = round(
            (ai_score * 0.6) +
            (keyword_score * 0.4)
        )

        final_score = max(
            keyword_score,
            weighted_score
        )

        final_score = min(100, final_score)

        if ai_result["label"] == "SCAM":

            indicators.append(
                "AI model detected potentially "
                "fraudulent text."
            )

        analysis_type = "hybrid"
        is_demo = False

        logger.info(
            "Hybrid fraud analysis completed"
        )

    except Exception as error:

        logger.warning(
            "AI unavailable. Using keyword fallback: %s",
            type(error).__name__
        )

        ai_result = None
        ai_score = None
        final_score = keyword_score

        analysis_type = "keyword_fallback"
        is_demo = True

        recommendations.append(
            "AI analysis is currently unavailable. "
            "This result uses keyword-based detection only."
        )

    recommendations.append(
        "Verify the company and job offer independently "
        "before sharing personal information or making payments."
    )

    risk_level = get_risk_level(final_score)

    return {
        "score": final_score,
        "riskLevel": risk_level,
        "indicators": list(dict.fromkeys(indicators)),
        "recommendations": list(dict.fromkeys(recommendations)),
        "isDemo": is_demo,
        "analysisType": analysis_type,
        "keywordScore": keyword_score,
        "aiScore": ai_score,
        "aiPrediction": ai_result
    }
