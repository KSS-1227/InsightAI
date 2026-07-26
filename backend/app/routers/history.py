# backend/app/routers/history.py
# GET /history — placeholder for future server-side session persistence.

import logging
from fastapi import APIRouter
from backend.app.schemas.research import HistoryResponse

logger = logging.getLogger("insightai.history")
router = APIRouter(prefix="/history", tags=["History (future)"])


@router.get(
    "",
    response_model=HistoryResponse,
    summary="Research history (coming soon)",
)
async def get_history():
    """
    Future endpoint for server-side research history.
    The frontend currently stores sessions in localStorage.
    Returns an empty list until a database is integrated.
    """
    return HistoryResponse(items=[], total=0)
