from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware

from core.config import settings
from core.exceptions import register_exception_handlers
from core.logging_config import logger
from core.auth import get_current_user

from middleware.request_logger import log_requests
from middleware.request_size import RequestSizeMiddleware

from routes.analysis import router as analysis_router


# Create FastAPI application
app = FastAPI(
    title=settings.APP_NAME,
    description="Backend API for JobShield Job Fraud Detection System",
    version=settings.APP_VERSION,
    debug=settings.DEBUG,
)


# Request logging middleware
app.middleware("http")(log_requests)


# Request size middleware
app.add_middleware(
    RequestSizeMiddleware,
    max_size=128 * 1024
)


# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=[
        "X-Request-ID",
        "X-Process-Time",
    ],
)


# Register global exception handlers
register_exception_handlers(app)


# Public home endpoint
@app.get("/")
def home():
    return {
        "message": "Welcome to JobShield API",
        "version": settings.APP_VERSION,
    }


# Public health endpoint
@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "JobShield Backend",
        "version": settings.APP_VERSION,
    }


# Protected analysis router
app.include_router(
    analysis_router,
    tags=["Job Analysis"],
    dependencies=[Depends(get_current_user)],
)


# Application startup log
logger.info(
    "%s initialized | Version: %s | Environment: %s",
    settings.APP_NAME,
    settings.APP_VERSION,
    settings.APP_ENV,
)