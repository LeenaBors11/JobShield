from unittest.mock import patch
from types import SimpleNamespace

from services.fraud_detector import detect_fraud
from services.hybrid_detector import detect_hybrid_fraud
from services.huggingface_service import huggingface_service


test_cases = [

    {
        "name": "Low Risk Job",

        "description":
            "We are hiring a Python developer with SQL knowledge. "
            "Candidates will attend a technical interview.",

        "ai_score": 5,
        "expected_score": 3,
        "expected_risk": "Low Risk"
    },

    {
        "name": "Medium Risk Job",

        "description":
            "Candidates must pay a registration fee "
            "to confirm their application.",

        "ai_score": 20,
        "expected_score": 40,
        "expected_risk": "Medium Risk"
    },

    {
        "name": "Critical Warning with SAFE AI Prediction",

        "description":
            "Please share your OTP to confirm your job application.",

        "ai_score": 2,
        "expected_score": 70,
        "expected_risk": "High Risk"
    },

    {
        "name": "Both Detectors Identify Fraud",

        "description":
            "Pay a registration fee. Guaranteed job.",

        "ai_score": 80,
        "expected_score": 82,
        "expected_risk": "High Risk"
    },

    {
        "name": "Maximum Score Protection",

        "description":
            "Guaranteed job. No interview required. "
            "Pay a registration fee and security deposit. "
            "Share your OTP.",

        "ai_score": 99,
        "expected_score": 100,
        "expected_risk": "High Risk"
    }
]


passed = 0

for test in test_cases:

    job_data = SimpleNamespace(

        jobTitle="Test Job",

        jobDescription=test["description"]
    )

    keyword_result = detect_fraud(job_data)

    ai_score = test["ai_score"]

    mock_ai_result = {

        "success": True,

        "label": "SCAM" if ai_score > 50 else "SAFE",

        "confidence": max(ai_score, 100 - ai_score),

        "safeScore": 100 - ai_score,

        "scamScore": ai_score,

        "modelId": "rehan-ml/scamshield-scam-detector"
    }

    with patch.object(

        huggingface_service,

        "predict",

        return_value=mock_ai_result
    ):

        result = detect_hybrid_fraud(

            job_data.jobDescription,

            keyword_result
        )

    success = (

        result["score"] == test["expected_score"]

        and result["riskLevel"] == test["expected_risk"]

        and result["analysisType"] == "hybrid"

        and result["isDemo"] is False

        and result["keywordScore"] == keyword_result["score"]

        and result["aiScore"] == ai_score
    )

    if success:

        passed += 1

    print("-" * 50)

    print("Test:", test["name"])

    print("Keyword Score:", result["keywordScore"])

    print("AI Score:", result["aiScore"])

    print("Final Score:", result["score"])

    print("Risk Level:", result["riskLevel"])

    print("Status:", "PASSED" if success else "FAILED")


print("=" * 50)

print("Total Tests:", len(test_cases))

print("Passed:", passed)

print("Failed:", len(test_cases) - passed)

print("=" * 50)

if passed != len(test_cases):

    raise SystemExit(1)