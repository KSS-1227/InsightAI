# backend/app/routers/chat.py
# POST /chat — placeholder, ready for future conversational interface.

import logging
from fastapi import APIRouter
from backend.app.schemas.research import ChatRequest

logger = logging.getLogger("insightai.chat")
router = APIRouter(prefix="/chat", tags=["Chat (future)"])


@router.post("", summary="Conversational chat (coming soon)")
async def chat(request: ChatRequest):
    """
    Future endpoint for multi-turn conversational research.
    Returns 200 with a `not_implemented` status so the frontend can handle it
    gracefully without a 404 or 500.
    """
    logger.debug("POST /chat  message=%r", request.message[:60])
    return {
        "status": "not_implemented",
        "message": "Conversational chat is on the roadmap. Use POST /research for now.",
    }
