
from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from starlette.exceptions import HTTPException

from core.logging_config import logger


# Handle HTTP exceptions
async def http_exception_handler(
    request: Request,
    exc: HTTPException
):
    return JSONResponse(
        status_code=exc.status_code,
        headers=exc.headers,
        content={
            "success": False,
            "statusCode": exc.status_code,
            "message": exc.detail,
            "path": request.url.path
        }
    )


# Handle request validation errors
async def validation_exception_handler(
    request: Request,
    exc: RequestValidationError
):
    errors = []

    for error in exc.errors():
        field = ".".join(
            str(item)
            for item in error["loc"]
            if item != "body"
        )

        errors.append({
            "field": field,
            "message": error["msg"]
        })

    return JSONResponse(
        status_code=422,
        content={
            "success": False,
            "statusCode": 422,
            "message": "Invalid request data.",
            "errors": errors,
            "path": request.url.path
        }
    )


# Handle unexpected server errors
async def general_exception_handler(
    request: Request,
    exc: Exception
):
    logger.error(
        "Unexpected server error | Path: %s | Type: %s",
        request.url.path,
        type(exc).__name__
    )

    return JSONResponse(
        status_code=500,
        content={
            "success": False,
            "statusCode": 500,
            "message": (
                "Something went wrong. "
                "Please try again later."
            ),
            "path": request.url.path
        }
    )


# Register all exception handlers
def register_exception_handlers(app: FastAPI):

    app.add_exception_handler(
        HTTPException,
        http_exception_handler
    )

    app.add_exception_handler(
        RequestValidationError,
        validation_exception_handler
    )

    app.add_exception_handler(
        Exception,
        general_exception_handler
    )
