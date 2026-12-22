
import logging
from pathlib import Path
from logging.handlers import RotatingFileHandler


# Locate backend directory
BASE_DIR = Path(__file__).resolve().parent.parent

# Create logs directory automatically
LOG_DIR = BASE_DIR / "logs"
LOG_DIR.mkdir(parents=True, exist_ok=True)

# Log file location
LOG_FILE = LOG_DIR / "jobshield.log"


def setup_logging():

    # Create logger
    logger = logging.getLogger("jobshield")
    logger.setLevel(logging.INFO)

    # Prevent duplicate logs
    logger.propagate = False

    if logger.handlers:
        return logger

    # Define log format
    formatter = logging.Formatter(
        "%(asctime)s | %(levelname)s | %(message)s",
        datefmt="%Y-%m-%d %H:%M:%S"
    )

    # Display logs in terminal
    console_handler = logging.StreamHandler()
    console_handler.setFormatter(formatter)

    # Store logs in file
    file_handler = RotatingFileHandler(
        LOG_FILE,
        maxBytes=5 * 1024 * 1024,
        backupCount=3,
        encoding="utf-8"
    )

    file_handler.setFormatter(formatter)

    # Register handlers
    logger.addHandler(console_handler)
    logger.addHandler(file_handler)

    return logger


# Create shared logger
logger = setup_logging()
