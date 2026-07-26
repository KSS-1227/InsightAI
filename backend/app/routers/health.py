# backend/app/routers/health.py

import os
import logging
from datetime import datetime, timezone
from fastapi import APIRouter
from backend.app.schemas.research import HealthResponse

logger = logging.getLogger("insightai.health")
router = APIRouter(tags=["Health"])

_VERSION = "1.0.0"


@router.get(
    "/",
    summary="API root",
    response_description="Basic project info",
)
async def root():
    """Returns project name and running status."""
    return {
        "project": "InsightAI",
        "status": "running",
        "version": _VERSION,
        "docs": "/docs",
    }


@router.get(
    "/health",
    response_model=HealthResponse,
    summary="Health check",
    response_description="API health and configuration status",
)
async def health():
    """
    Returns API health status.

    `api_keys_present` is `true` only when both TOGETHER_API_KEY and
    TAVILY_API_KEY environment variables are set.
    """
    keys_ok = bool(os.environ.get("TOGETHER_API_KEY")) and bool(
        os.environ.get("TAVILY_API_KEY")
    )
    logger.debug("health check — keys_ok=%s", keys_ok)
    return HealthResponse(
        status="healthy",
        version=_VERSION,
        timestamp=datetime.now(timezone.utc).isoformat(),
        api_keys_present=keys_ok,
    )
