from unittest.mock import patch

from fastapi import HTTPException

from core.rate_limiter import RateLimiter


limiter = RateLimiter(
    max_requests=5,
    window_seconds=60
)

print("=" * 50)
print("RATE LIMITING TESTS")
print("=" * 50)


with patch(
    "core.rate_limiter.time.monotonic"
) as mock_time:

    mock_time.return_value = 1000

    # Test 1: First five requests allowed

    for i in range(5):

        limiter.check("test-user-1")

        print(f"Request {i + 1}: ALLOWED")

    print("Test 1: PASSED")


    # Test 2: Sixth request blocked

    try:

        limiter.check("test-user-1")

    except HTTPException as error:

        assert error.status_code == 429

        assert error.headers["Retry-After"] == "60"

        print("Request 6: BLOCKED")
        print("Status Code: 429")
        print("Test 2: PASSED")

    else:

        raise AssertionError(
            "Rate limit failed"
        )


    # Test 3: Different user is unaffected

    limiter.check("test-user-2")

    print("Test 3: User isolation PASSED")


    # Test 4: Request allowed after 60 seconds

    mock_time.return_value = 1060

    limiter.check("test-user-1")

    print("Test 4: Rate limit reset PASSED")


print("=" * 50)
print("ALL RATE LIMITING TESTS PASSED")
print("=" * 50)