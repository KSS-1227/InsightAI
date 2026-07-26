# backend/app/schemas/research.py
#
# All Pydantic v2 request/response models.
# No business logic lives here — pure data contracts only.

from __future__ import annotations

from typing import List, Optional
from pydantic import BaseModel, Field, model_validator


# ── Requests ─────────────────────────────────────────────────────────────────

class ResearchRequest(BaseModel):
    """
    Accepted by POST /research and POST /research/stream.

    Supports two equivalent field names for backward-compatibility:
    - ``query``  — preferred (new spec)
    - ``topic``  — legacy (original frontend)

    At least one must be provided and non-empty.
    """

    query: Optional[str] = Field(
        None,
        description="The research question or topic.",
        examples=["Impact of quantum computing on cybersecurity"],
    )
    topic: Optional[str] = Field(
        None,
        description="Alias for `query` (legacy field — prefer `query`).",
    )
    max_iterations: int = Field(
        15,
        ge=5,
        le=25,
        description="Maximum LangGraph recursion steps (5–25).",
    )

    @model_validator(mode="after")
    def _resolve_query(self) -> "ResearchRequest":
        # Normalise: copy topic → query if query is absent
        if not self.query and self.topic:
            self.query = self.topic
        if not self.query or not self.query.strip():
            raise ValueError("'query' (or 'topic') must be a non-empty string.")
        self.query = self.query.strip()
        return self


class ChatRequest(BaseModel):
    """Body for POST /chat (future feature)."""

    message: str = Field(..., min_length=1, description="User message.")
    session_id: Optional[str] = Field(None, description="Optional session identifier.")


# ── Responses ─────────────────────────────────────────────────────────────────

class HealthResponse(BaseModel):
    """Returned by GET /health."""

    status: str = Field(..., examples=["healthy"])
    version: str
    timestamp: str
    api_keys_present: bool


class ResearchResponse(BaseModel):
    """
    Returned by POST /research.

    ``answer``  — first non-empty line of the report (executive summary).
    ``report``  — full markdown research report (900–1 400 words).
    ``sources`` — raw research findings gathered by the Researcher agent.
    """

    answer: str = Field(..., description="Short executive summary (first paragraph).")
    report: str = Field(..., description="Full markdown research report.")
    sources: List[str] = Field(
        default_factory=list, description="Raw research findings."
    )
    revision_number: int = Field(..., description="Number of writer revisions.")
    word_count: int
    char_count: int


class HistoryItem(BaseModel):
    id: str
    topic: str
    timestamp: str
    word_count: Optional[int] = None
    status: str


class HistoryResponse(BaseModel):
    items: List[HistoryItem]
    total: int
