from pydantic import ValidationError
from fastapi import FastAPI, Request
from fastapi.testclient import TestClient

from models.schemas import JobAnalysisRequest
from middleware.request_size import RequestSizeMiddleware


valid_data = {
    "jobTitle": "Python Developer",
    "companyName": "Test Technology",
    "jobUrl": "https://example.com/jobs/123",
    "jobDescription": (
        "We are hiring a Python developer "
        "with programming and database knowledge."
    )
}


passed = 0
failed = 0


def test_validation(name, changes, should_pass):

    global passed, failed

    data = {
        **valid_data,
        **changes
    }

    try:
        JobAnalysisRequest(**data)
        actual_result = True

    except ValidationError:
        actual_result = False

    if actual_result == should_pass:
        passed += 1
        print(f"PASS: {name}")

    else:
        failed += 1
        print(f"FAIL: {name}")


print("=" * 50)
print("INPUT VALIDATION TESTS")
print("=" * 50)


# Test 1: Valid job details
test_validation(
    "Valid job details",
    {},
    True
)


# Test 2: Empty job title
test_validation(
    "Empty job title",
    {"jobTitle": ""},
    False
)


# Test 3: Whitespace-only title
test_validation(
    "Whitespace-only title",
    {"jobTitle": "     "},
    False
)


# Test 4: Invalid company name
test_validation(
    "Invalid company name",
    {"companyName": "A"},
    False
)


# Test 5: Short job description
test_validation(
    "Short job description",
    {"jobDescription": "Apply now"},
    False
)


# Test 6: Long job description
test_validation(
    "Long job description",
    {"jobDescription": "A" * 10001},
    False
)


# Test 7: Invalid job URL
test_validation(
    "Invalid job URL",
    {"jobUrl": "not-a-url"},
    False
)


# Test 8: Optional job URL
test_validation(
    "Empty optional URL",
    {"jobUrl": ""},
    True
)


# Test 9: Unexpected field
test_validation(
    "Unexpected risk score field",
    {"riskScore": 0},
    False
)


# Test 10: Incorrect data type
test_validation(
    "Numeric job title",
    {"jobTitle": 12345},
    False
)


# Test 11: Request size protection
test_app = FastAPI()

test_app.add_middleware(
    RequestSizeMiddleware,
    max_size=128 * 1024
)


@test_app.post("/api/analyze")
async def test_endpoint(request: Request):

    return {
        "received": len(await request.body())
    }


with TestClient(test_app) as client:

    normal_response = client.post(
        "/api/analyze",
        json=valid_data
    )

    large_response = client.post(
        "/api/analyze",
        content=b"A" * (128 * 1024 + 1)
    )

    if (
        normal_response.status_code == 200
        and large_response.status_code == 413
    ):

        passed += 1
        print("PASS: Request size protection")

    else:

        failed += 1
        print("FAIL: Request size protection")


# Final test results
print("=" * 50)

print("Total Tests:", passed + failed)
print("Passed:", passed)
print("Failed:", failed)

print("=" * 50)

assert failed == 0, "Some validation tests failed."

print("ALL INPUT VALIDATION TESTS PASSED")