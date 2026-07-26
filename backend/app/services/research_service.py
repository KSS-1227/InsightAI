# backend/app/services/research_service.py
#
# Thin service layer that wraps the existing LangGraph workflow.
#
# Design rule:
#   The root-level graph.py / agents.py / prompts.py are NEVER modified.
#   This file is the only place that imports from the root workflow;
#   it imports lazily (inside functions) so that the FastAPI process can
#   start up and serve /health even before the LLM clients are initialised.

from __future__ import annotations

import asyncio
import json
import logging
from typing import AsyncGenerator

logger = logging.getLogger("insightai.service")


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def _sse(event: str, data: dict) -> str:
    """Format a single Server-Sent Event frame."""
    return f"event: {event}\ndata: {json.dumps(data)}\n\n"


def _extract_final(all_states: list[tuple[str, dict]]) -> tuple[str, dict]:
    """
    Walk the state list in reverse and return the first (draft, state) pair
    where the draft is longer than 50 characters.
    """
    for _, state in reversed(all_states):
        if isinstance(state, dict):
            candidate = state.get("draft", "").strip()
            if len(candidate) > 50:
                return candidate, state
    return "", {}


# ---------------------------------------------------------------------------
# Core pipeline runner  (synchronous, runs in a thread-pool executor)
# ---------------------------------------------------------------------------

def _run_pipeline(query: str, max_iterations: int) -> list[tuple[str, dict]]:
    """
    Execute the LangGraph workflow exactly as app.py does — no changes.

    Importing `graph` here (lazily) means:
      1. sys.path is already patched by the time this is called.
      2. The LLM / Tavily clients are initialised only when a request arrives,
         not at server startup.
    """
    from backend.app.core.graph import app as langgraph_app  # noqa: PLC0415

    initial_state = {
        "main_task": query,
        "research_findings": [],
        "draft": "",
        "critique_notes": "",
        "revision_number": 0,
        "next_step": "",
        "current_sub_task": "",
    }
    config = {"recursion_limit": max_iterations}

    steps: list[tuple[str, dict]] = []
    for step in langgraph_app.stream(initial_state, config=config):
        node_name = list(step.keys())[0]
        node_output = step[node_name]
        steps.append((node_name, node_output))
        logger.debug("step: %s", node_name)

    return steps


# ---------------------------------------------------------------------------
# SSE streaming  (POST /research/stream)
# ---------------------------------------------------------------------------

async def stream_research(
    query: str, max_iterations: int
) -> AsyncGenerator[str, None]:
    """
    Run the LangGraph pipeline in a thread-pool executor and yield SSE frames.

    All steps are collected first (LangGraph's .stream() is synchronous),
    then emitted as SSE events — this is the correct async-safe pattern.
    """
    logger.info("stream_research started: %r", query)
    try:
        loop = asyncio.get_event_loop()
        all_states: list[tuple[str, dict]] = await loop.run_in_executor(
            None, _run_pipeline, query, max_iterations
        )
    except Exception as exc:
        logger.exception("Pipeline error")
        yield _sse("error", {"message": str(exc)})
        return

    total = len(all_states)
    logger.info("pipeline finished in %d steps", total)

    for i, (node_name, node_output) in enumerate(all_states, start=1):
        progress = round(min(i / max(max_iterations, total), 0.95), 2)

        payload: dict = {
            "step": i,
            "node": node_name,
            "progress": progress,
        }

        if node_name == "supervisor":
            payload["next_step"] = node_output.get("next_step", "")
            payload["task"] = node_output.get("current_sub_task", "")

        elif node_name == "researcher":
            findings = node_output.get("research_findings", [])
            payload["findings_count"] = len(findings)
            payload["latest_finding"] = findings[-1][:500] if findings else ""

        elif node_name == "writer":
            draft = node_output.get("draft", "")
            payload["revision"] = node_output.get("revision_number", 0)
            payload["draft_length"] = len(draft)
            payload["draft_preview"] = draft[:400] if draft else ""

        elif node_name == "critiquer":
            critique = node_output.get("critique_notes", "")
            payload["approved"] = "APPROVED" in critique.upper()
            payload["critique_preview"] = critique[:400] if critique else ""

        yield _sse("step", payload)
        await asyncio.sleep(0)  # let the event loop breathe between frames

    # ── Final complete event ──────────────────────────────────────────────
    final_draft, final_state = _extract_final(all_states)
    if final_draft:
        yield _sse(
            "complete",
            {
                "progress": 1.0,
                "draft": final_draft,
                "revision_number": final_state.get("revision_number", 0),
                "research_count": len(final_state.get("research_findings", [])),
                "word_count": len(final_draft.split()),
                "char_count": len(final_draft),
                "research_findings": final_state.get("research_findings", []),
            },
        )
    else:
        yield _sse("error", {"message": "No report was generated. Please try again."})


# ---------------------------------------------------------------------------
# Sync research  (POST /research)
# ---------------------------------------------------------------------------

async def run_research_sync(query: str, max_iterations: int) -> dict:
    """
    Run the full pipeline and return a structured dict when complete.
    This is the primary endpoint the spec requires.
    """
    logger.info("run_research_sync started: %r", query)
    loop = asyncio.get_event_loop()

    try:
        all_states: list[tuple[str, dict]] = await loop.run_in_executor(
            None, _run_pipeline, query, max_iterations
        )
    except Exception as exc:
        logger.exception("Pipeline error")
        raise

    final_draft, final_state = _extract_final(all_states)
    if not final_draft:
        raise ValueError("No report was generated.")

    # Build a short executive summary from the first non-empty line
    lines = [ln.strip() for ln in final_draft.splitlines() if ln.strip()]
    answer = lines[0] if lines else final_draft[:400]

    return {
        "answer": answer,
        "report": final_draft,
        "sources": final_state.get("research_findings", []),
        "revision_number": final_state.get("revision_number", 0),
        "word_count": len(final_draft.split()),
        "char_count": len(final_draft),
    }
