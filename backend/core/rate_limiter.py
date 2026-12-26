import time
import math

from collections import deque
from threading import Lock

from fastapi import HTTPException, status

from core.logging_config import logger


class RateLimiter:

    def __init__(
        self,
        max_requests=5,
        window_seconds=60
    ):

        self.max_requests = max_requests
        self.window_seconds = window_seconds

        self.requests = {}
        self.lock = Lock()

    def check(self, user_id: str):

        current_time = time.monotonic()

        with self.lock:

            cutoff = current_time - self.window_seconds

            # Remove expired request records
            for key in list(self.requests):

                timestamps = self.requests[key]

                while timestamps and timestamps[0] <= cutoff:
                    timestamps.popleft()

                if not timestamps:
                    del self.requests[key]

            # Get request history for current user
            user_requests = self.requests.setdefault(
                user_id,
                deque()
            )

            # Check request limit
            if len(user_requests) >= self.max_requests:

                retry_after = max(
                    1,
                    math.ceil(
                        self.window_seconds
                        - (current_time - user_requests[0])
                    )
                )

                logger.warning(
                    "Job analysis rate limit exceeded"
                )

                raise HTTPException(
                    status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                    detail=(
                        "Too many analysis requests. "
                        f"Please try again in {retry_after} seconds."
                    ),
                    headers={
                        "Retry-After": str(retry_after)
                    }
                )

            # Record the allowed request
            user_requests.append(current_time)


# Job analysis rate limiter
analysis_rate_limiter = RateLimiter(
    max_requests=5,
    window_seconds=60
)