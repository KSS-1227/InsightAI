# backend/app/routers/research.py

import logging
from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse

from backend.app.schemas.research import ResearchRequest, ResearchResponse
from backend.app.services.research_service import stream_research, run_research_sync

logger = logging.getLogger("insightai.research")
router = APIRouter(prefix="/research", tags=["Research"])


# ── POST /research  (primary endpoint) ───────────────────────────────────────
@router.post(
    "",
    response_model=ResearchResponse,
    summary="Run research (sync)",
    response_description="Completed research report with answer, full report and sources",
)
async def research_sync(request: ResearchRequest):
    """
    Runs the full multi-agent LangGraph pipeline synchronously.

    **Request body**
    ```json
    { "query": "Impact of quantum computing on cybersecurity" }
    ```

    **Response**
    ```json
    {
      "answer": "Executive summary line ...",
      "report": "# Full markdown report ...",
      "sources": ["Finding 1 ...", "Finding 2 ..."],
      "revision_number": 2,
      "word_count": 1102,
      "char_count": 6843
    }
    ```

    The pipeline behaviour is identical to the original Streamlit application.
    """
    query = (request.query or "").strip()
    logger.info("POST /research  query=%r  max_iter=%d", query, request.max_iterations)

    try:
        result = await run_research_sync(query, request.max_iterations)
        return ResearchResponse(**result)
    except ValueError as exc:
        raise HTTPException(status_code=500, detail=str(exc))
    except Exception as exc:
        logger.exception("Unexpected pipeline error")
        raise HTTPException(status_code=500, detail=f"Pipeline error: {exc}")


# ── POST /research/stream  (SSE streaming) ───────────────────────────────────
@router.post(
    "/stream",
    summary="Stream research progress via SSE",
    response_description="Server-Sent Event stream of agent steps + final report",
)
async def research_stream(request: ResearchRequest):
    """
    Runs the LangGraph pipeline and emits **Server-Sent Events** for every
    agent step, followed by a final `complete` event containing the full report.

    **SSE event types**

    | event | description |
    |-------|-------------|
    | `step` | per-agent progress update |
    | `complete` | final report payload |
    | `error` | pipeline or network error |

    Use this endpoint to drive the real-time agent-status UI.
    """
    query = (request.query or "").strip()
    logger.info("POST /research/stream  query=%r", query)

    return StreamingResponse(
        stream_research(query, request.max_iterations),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "X-Accel-Buffering": "no",
            "Connection": "keep-alive",
        },
    )
