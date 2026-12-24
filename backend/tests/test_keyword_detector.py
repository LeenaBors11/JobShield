from types import SimpleNamespace

from services.fraud_detector import detect_fraud


test_cases = [

    {
        "name": "Legitimate Job",

        "description":
            "We are hiring a Python developer with SQL "
            "knowledge. Candidates will attend a technical interview.",

        "expected_score": 0,

        "expected_risk": "Low Risk"
    },

    {
        "name": "Negative Payment Phrase",

        "description":
            "No registration fee required. Candidates "
            "will attend a technical interview.",

        "expected_score": 0,

        "expected_risk": "Low Risk"
    },

    {
        "name": "Suspicious Payment",

        "description":
            "Candidates must pay a registration fee "
            "to confirm their application.",

        "expected_score": 40,

        "expected_risk": "Medium Risk"
    },

    {
        "name": "Sensitive Information Request",

        "description":
            "Please share your OTP to verify your application.",

        "expected_score": 70,

        "expected_risk": "High Risk"
    },

    {
        "name": "Multiple Fraud Indicators",

        "description":
            "Guaranteed job. No interview required. "
            "Pay a registration fee and security deposit. "
            "Contact only on WhatsApp. Share OTP.",

        "expected_score": 100,

        "expected_risk": "High Risk"
    },

    {
        "name": "Repeated Keywords",

        "description":
            "Registration fee, registration fee, registration fee.",

        "expected_score": 40,

        "expected_risk": "Medium Risk"
    },

    {
        "name": "Legitimate Urgent Hiring",

        "description":
            "Urgent hiring for a software developer. "
            "Technical interview and HR discussion required.",

        "expected_score": 5,

        "expected_risk": "Low Risk"
    },

    {
        "name": "Safety Warning",

        "description":
            "Never share your OTP. No registration fee required.",

        "expected_score": 0,

        "expected_risk": "Low Risk"
    }
]


passed = 0

for test in test_cases:

    job_data = SimpleNamespace(

        jobTitle="Test Job",

        jobDescription=test["description"]
    )

    result = detect_fraud(job_data)

    success = (

        result["score"] == test["expected_score"]

        and

        result["riskLevel"] == test["expected_risk"]
    )

    if success:

        passed += 1

    print("-" * 50)

    print("Test:", test["name"])

    print("Score:", result["score"])

    print("Risk Level:", result["riskLevel"])

    print("Status:", "PASSED" if success else "FAILED")


print("=" * 50)

print(f"Total Tests: {len(test_cases)}")

print(f"Passed: {passed}")

print(f"Failed: {len(test_cases) - passed}")

print("=" * 50)

if passed != len(test_cases):

    raise SystemExit(1)