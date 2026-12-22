
import httpx

from fastapi import Depends, HTTPException, status
from fastapi.security import (
    HTTPBearer,
    HTTPAuthorizationCredentials
)

from core.config import settings
from core.logging_config import logger


# Bearer token authentication
security = HTTPBearer(auto_error=False)


async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    # 1. Check whether access token exists
    if credentials is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required. Please log in.",
            headers={"WWW-Authenticate": "Bearer"}
        )

    access_token = credentials.credentials

    # 2. Verify Supabase configuration
    if not settings.SUPABASE_URL or not settings.SUPABASE_PUBLISHABLE_KEY:
        logger.error(
            "Supabase authentication configuration missing"
        )

        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Authentication service is unavailable."
        )

    # 3. Supabase user verification endpoint
    auth_url = (
        f"{settings.SUPABASE_URL.rstrip('/')}/auth/v1/user"
    )

    headers = {
        "apikey": settings.SUPABASE_PUBLISHABLE_KEY,
        "Authorization": f"Bearer {access_token}"
    }

    # 4. Verify access token through Supabase
    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            response = await client.get(
                auth_url,
                headers=headers
            )

    except httpx.RequestError:
        logger.error(
            "Unable to connect to Supabase Auth"
        )

        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Authentication service is unavailable."
        )

    # 5. Handle invalid or expired tokens
    if response.status_code in (400, 401, 403):
        logger.warning(
            "Authentication failed: invalid access token"
        )

        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired access token.",
            headers={"WWW-Authenticate": "Bearer"}
        )

    # 6. Handle other authentication service errors
    if response.status_code != 200:
        logger.error(
            "Supabase authentication service returned status %s",
            response.status_code
        )

        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Authentication service is unavailable."
        )

    # 7. Retrieve authenticated user details
    try:
        user = response.json()

    except ValueError:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Invalid authentication service response."
        )

    if not isinstance(user, dict) or not user.get("id"):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Unable to verify user identity.",
            headers={"WWW-Authenticate": "Bearer"}
        )

    # 8. Authentication successful
    logger.info("User authentication successful")

    return user
