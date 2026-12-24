from unittest.mock import patch

from services.hybrid_detector import detect_hybrid_fraud

from services.huggingface_service import (
    huggingface_service,
    ModelPredictionError
)


keyword_result = {

    "score": 70,

    "riskLevel": "High Risk",

    "indicators": [
        "Critical warning: Request for sensitive credentials detected."
    ],

    "recommendations": [
        "Never share your OTP."
    ],

    "isDemo": True
}


with patch.object(

    huggingface_service,

    "predict",

    side_effect=ModelPredictionError(
        "Simulated AI failure"
    )

):

    result = detect_hybrid_fraud(

        "Please share your OTP to confirm your job.",

        keyword_result
    )


print("=" * 50)

print("AI FALLBACK TEST")

print("=" * 50)

print("Final Score:", result["score"])

print("Risk Level:", result["riskLevel"])

print("Analysis Type:", result["analysisType"])

print("Keyword Score:", result["keywordScore"])

print("AI Score:", result["aiScore"])

print("Is Demo:", result["isDemo"])


assert result["score"] == 70

assert result["riskLevel"] == "High Risk"

assert result["analysisType"] == "keyword_fallback"

assert result["aiScore"] is None

assert result["aiPrediction"] is None

assert result["isDemo"] is True


print("=" * 50)

print("AI FALLBACK TEST PASSED")

print("=" * 50)