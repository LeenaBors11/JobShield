import time
import math

from collections import deque
from threading import Lock
from fastapi import HTTPException


class RateLimiter:

    def __init__(self, max_requests=5, window_seconds=60):
        self.max_requests = max_requests
        self.window_seconds = window_seconds
        self.requests = {}
        self.lock = Lock()

    def check(self, user_id: str):

        with self.lock:

            current_time = time.monotonic()

            # Remove expired requests
            for key in list(self.requests):

                timestamps = self.requests[key]

                while timestamps and (
                    current_time - timestamps[0]
                    >= self.window_seconds
                ):
                    timestamps.popleft()

                if not timestamps:
                    del self.requests[key]

            # Get current user's requests
            user_requests = self.requests.setdefault(
                user_id, deque()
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

                raise HTTPException(
                    status_code=429,
                    detail=(
                        "Too many analysis requests. "
                        f"Please try again in {retry_after} seconds."
                    ),
                    headers={
                        "Retry-After": str(retry_after)
                    }
                )

            # Record allowed request
            user_requests.append(current_time)


analysis_rate_limiter = RateLimiter(
    max_requests=5,
    window_seconds=60
)