import math

from services.huggingface_service import (
    huggingface_service,
    AIServiceError
)
from core.logging_config import logger


# ==========================================
# SCORING CONFIGURATION
# ==========================================

AI_WEIGHT = 0.6
KEYWORD_WEIGHT = 0.4

CRITICAL_RISK_MINIMUM = 70

AGREEMENT_THRESHOLD = 60
AGREEMENT_BONUS = 10


# ==========================================
# VALIDATE SCORE
# ==========================================

def validate_score(score):

    if isinstance(score, bool):

        raise ValueError("Invalid score type.")

    if not isinstance(score, (int, float)):

        raise ValueError("Score must be numeric.")

    if not math.isfinite(score):

        raise ValueError("Score must be finite.")

    if not 0 <= score <= 100:

        raise ValueError("Score must be between 0 and 100.")

    return float(score)


# ==========================================
# DETERMINE RISK LEVEL
# ==========================================

def get_risk_level(score):

    if score <= 30:

        return "Low Risk"

    elif score <= 69:

        return "Medium Risk"

    return "High Risk"


# ==========================================
# VALIDATE AI RESPONSE
# ==========================================

def validate_ai_result(ai_result):

    if not isinstance(ai_result, dict):

        raise ValueError("Invalid AI response.")

    if ai_result.get("success") is not True:

        raise ValueError("AI prediction was unsuccessful.")

    if ai_result.get("label") not in ("SAFE", "SCAM"):

        raise ValueError("Invalid AI prediction label.")

    validate_score(ai_result.get("confidence"))

    validate_score(ai_result.get("safeScore"))

    return validate_score(
        ai_result.get("scamScore")
    )


# ==========================================
# CHECK CRITICAL FRAUD INDICATORS
# ==========================================

def has_critical_indicator(indicators):

    return any(

        indicator.lower().startswith("critical warning:")

        for indicator in indicators

        if isinstance(indicator, str)
    )


# ==========================================
# CALCULATE HYBRID SCORE
# ==========================================

def calculate_hybrid_score(
    keyword_score,
    ai_score,
    indicators
):

    keyword_score = validate_score(keyword_score)

    ai_score = validate_score(ai_score)

    # Weighted score calculation
    weighted_score = round(

        (ai_score * AI_WEIGHT) +

        (keyword_score * KEYWORD_WEIGHT)
    )

    # Prevent AI from reducing keyword risk
    final_score = max(

        keyword_score,

        weighted_score
    )

    # Increase risk when both detectors agree
    if (

        keyword_score >= AGREEMENT_THRESHOLD

        and

        ai_score >= AGREEMENT_THRESHOLD

    ):

        final_score += AGREEMENT_BONUS

    # Protect critical fraud warnings
    if has_critical_indicator(indicators):

        final_score = max(

            final_score,

            CRITICAL_RISK_MINIMUM
        )

    # Keep score between 0 and 100
    return int(

        min(100, max(0, round(final_score)))
    )


# ==========================================
# MAIN HYBRID DETECTION FUNCTION
# ==========================================

def detect_hybrid_fraud(
    job_description,
    keyword_result
):

    # Validate job description
    if not isinstance(job_description, str):

        raise ValueError(
            "Job description must be text."
        )

    if not job_description.strip():

        raise ValueError(
            "Job description cannot be empty."
        )

    # Get keyword detection result
    keyword_score = int(

        round(
            validate_score(keyword_result["score"])
        )
    )

    indicators = list(

        keyword_result.get("indicators", [])
    )

    recommendations = list(

        keyword_result.get("recommendations", [])
    )

    # ======================================
    # AI AND HYBRID ANALYSIS
    # ======================================

    try:

        ai_result = huggingface_service.predict(

            job_description
        )

        # Validate AI response
        ai_score = validate_ai_result(ai_result)

        # Calculate improved hybrid score
        final_score = calculate_hybrid_score(

            keyword_score,

            ai_score,

            indicators
        )

        # Add AI indicator
        if ai_result["label"] == "SCAM":

            indicators.append(

                "AI model detected potentially "
                "fraudulent text."
            )

            recommendations.append(

                "Independently verify the job offer "
                "before proceeding."
            )

        # Explain agreement between detectors
        if (

            keyword_score >= AGREEMENT_THRESHOLD

            and

            ai_score >= AGREEMENT_THRESHOLD

        ):

            indicators.append(

                "Both keyword detection and AI analysis "
                "identified elevated fraud risk."
            )

        analysis_type = "hybrid"

        is_demo = False

        logger.info(

            "Hybrid fraud analysis completed | "
            "Keyword score: %s | AI score: %.2f | "
            "Final score: %s",

            keyword_score,

            ai_score,

            final_score
        )

    # ======================================
    # KEYWORD FALLBACK
    # ======================================

    except (AIServiceError, ValueError) as error:

        logger.warning(

            "AI unavailable. Using keyword fallback: %s",

            type(error).__name__
        )

        ai_result = None

        ai_score = None

        final_score = keyword_score

        # Preserve critical warnings during fallback
        if has_critical_indicator(indicators):

            final_score = max(

                final_score,

                CRITICAL_RISK_MINIMUM
            )

        analysis_type = "keyword_fallback"

        is_demo = True

        recommendations.append(

            "AI analysis is currently unavailable. "
            "This result uses keyword-based detection only."
        )

    # ======================================
    # FINAL RESULT
    # ======================================

    recommendations.append(

        "Verify the company and job offer independently "
        "before sharing personal information or making payments."
    )

    risk_level = get_risk_level(final_score)

    return {

        "score": final_score,

        "riskLevel": risk_level,

        "indicators": list(
            dict.fromkeys(indicators)
        ),

        "recommendations": list(
            dict.fromkeys(recommendations)
        ),

        "isDemo": is_demo,

        "analysisType": analysis_type,

        "keywordScore": keyword_score,

        "aiScore": ai_score,

        "aiPrediction": ai_result
    }