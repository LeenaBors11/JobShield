
import time
import uuid

from fastapi import Request

from core.logging_config import logger


async def log_requests(
    request: Request,
    call_next
):

    # Generate unique request ID
    request_id = str(uuid.uuid4())

    # Record start time
    start_time = time.perf_counter()

    # Request information
    method = request.method
    path = request.url.path

    # Log incoming request
    logger.info(
        "Request started | ID: %s | %s %s",
        request_id,
        method,
        path
    )

    try:

        # Process request
        response = await call_next(request)

        # Calculate execution time
        duration = (
            time.perf_counter() - start_time
        ) * 1000

        status_code = response.status_code

        # Select logging level
        if status_code >= 500:
            log_level = "error"

        elif status_code >= 400:
            log_level = "warning"

        else:
            log_level = "info"

        # Log response information
        log_function = getattr(
            logger,
            log_level
        )

        log_function(
            "Request completed | ID: %s | "
            "%s %s | Status: %s | Time: %.2f ms",
            request_id,
            method,
            path,
            status_code,
            duration
        )

        # Add response headers
        response.headers["X-Request-ID"] = (
            request_id
        )

        response.headers["X-Process-Time"] = (
            f"{duration:.2f} ms"
        )

        return response

    except Exception:

        duration = (
            time.perf_counter() - start_time
        ) * 1000

        logger.error(
            "Request failed | ID: %s | "
            "%s %s | Time: %.2f ms",
            request_id,
            method,
            path,
            duration
        )

        # Pass error to exception handler
        raise
