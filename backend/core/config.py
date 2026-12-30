
import os
from pathlib import Path

from dotenv import load_dotenv


# Locate the backend directory
BASE_DIR = Path(__file__).resolve().parent.parent

# Load environment variables
load_dotenv(BASE_DIR / ".env")


class Settings:

    # Application configuration
    APP_NAME = os.getenv(
        "APP_NAME", "JobShield API"
    )

    APP_VERSION = os.getenv(
        "APP_VERSION", "1.0.0"
    )

    APP_ENV = os.getenv(
        "APP_ENV", "development"
    )

    DEBUG = os.getenv(
        "DEBUG", "False"
    ).strip().lower() in ("true", "1", "yes")

    # Server configuration
    HOST = os.getenv(
        "HOST", "127.0.0.1"
    )

    PORT = int(
        os.getenv("PORT", "8000")
    )

    # CORS configuration
    ALLOWED_ORIGINS = [
        origin.strip()
        for origin in os.getenv(
            "ALLOWED_ORIGINS",
            "http://localhost:5173,"
            "http://127.0.0.1:5173"
        ).split(",")
        if origin.strip()
    ]

    # Supabase configuration
    SUPABASE_URL = os.getenv(
        "SUPABASE_URL", ""
    )

    SUPABASE_PUBLISHABLE_KEY = os.getenv(
        "SUPABASE_PUBLISHABLE_KEY", ""
    )

    SUPABASE_SECRET_KEY = os.getenv(
        "SUPABASE_SECRET_KEY", ""
    )

    # Hugging Face configuration
    HF_TOKEN = os.getenv(
        "HF_TOKEN", ""
    )

    HF_MODEL_ID = os.getenv(
        "HF_MODEL_ID", ""
    )

    # AI model download configuration
    HF_LOCAL_FILES_ONLY = os.getenv(
        "HF_LOCAL_FILES_ONLY", "True"
    ).strip().lower() in ("true", "1", "yes")


# Create a shared settings object
settings = Settings()
