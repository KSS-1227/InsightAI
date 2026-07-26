# backend/app/main.py
#
# FastAPI application entry-point.
#
# HOW TO RUN (from the project root  "Insight AI/"):
#
#   uvicorn backend.app.main:app --reload --port 8000
#
# The server will be available at http://localhost:8000
# Swagger UI  →  http://localhost:8000/docs
# ReDoc       →  http://localhost:8000/redoc

import sys
import os
import logging
import logging.config
from pathlib import Path

_PROJECT_ROOT = Path(__file__).resolve().parents[2]   # …/Insight AI/

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from dotenv import load_dotenv

from app.routers import health, research, chat, upload, history

# Load .env from the project root
load_dotenv(_PROJECT_ROOT / ".env")

# ---------------------------------------------------------------------------
# Logging
# ---------------------------------------------------------------------------
logging.config.dictConfig(
    {
        "version": 1,
        "disable_existing_loggers": False,
        "formatters": {
            "default": {
                "format": "%(asctime)s  %(levelname)-8s  %(name)s  %(message)s",
                "datefmt": "%H:%M:%S",
            }
        },
        "handlers": {
            "console": {
                "class": "logging.StreamHandler",
                "formatter": "default",
            }
        },
        "root": {"level": "INFO", "handlers": ["console"]},
        "loggers": {
            "insightai": {"level": "DEBUG", "propagate": True},
            "uvicorn.access": {"level": "WARNING"},   # quieten request spam
        },
    }
)

logger = logging.getLogger("insightai.main")

# ---------------------------------------------------------------------------
# FastAPI instance
# ---------------------------------------------------------------------------
app = FastAPI(
    title="InsightAI API",
    description=(
        "## Autonomous Multi-Agent Research & Fact Verification System\n\n"
        "Powered by **LangGraph** · **LangChain** · **Google Gemini** · **Tavily**.\n\n"
        "### Quick start\n"
        "```bash\n"
        'curl -X POST http://localhost:8000/research \\\n'
        '  -H "Content-Type: application/json" \\\n'
        '  -d \'{"query": "Impact of quantum computing on cybersecurity"}\'\n'
        "```"
    ),
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    openapi_tags=[
        {"name": "Health",            "description": "Liveness and readiness checks"},
        {"name": "Research",          "description": "Core multi-agent research pipeline"},
        {"name": "Chat (future)",     "description": "Planned conversational interface"},
        {"name": "Upload (future)",   "description": "Planned document upload & analysis"},
        {"name": "History (future)",  "description": "Planned server-side session history"},
    ],
)

# ---------------------------------------------------------------------------
# CORS
# Dev:  CORS_ORIGINS=*  (default) — allows everything
# Prod: CORS_ORIGINS=https://your-project.vercel.app,http://localhost:5173
# ---------------------------------------------------------------------------
_raw_origins = os.environ.get("CORS_ORIGINS", "*")

if _raw_origins.strip() == "*":
    _origins = ["*"]
    _allow_credentials = False   # credentials + wildcard is forbidden by spec
else:
    # Always include local dev origin so the frontend works without re-deploy
    _explicit = [o.strip() for o in _raw_origins.split(",") if o.strip()]
    _origins = list(dict.fromkeys(_explicit + ["http://localhost:5173"]))
    _allow_credentials = True

app.add_middleware(
    CORSMiddleware,
    allow_origins=_origins,
    allow_credentials=_allow_credentials,
    allow_methods=["*"],
    allow_headers=["*"],
)

logger.info("CORS origins: %s", _origins)

# ---------------------------------------------------------------------------
# Global exception handler — never expose raw tracebacks to callers
# ---------------------------------------------------------------------------
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    logger.exception("Unhandled exception on %s %s", request.method, request.url.path)
    return JSONResponse(
        status_code=500,
        content={"detail": "Internal server error. Check server logs for details."},
    )

# ---------------------------------------------------------------------------
# Routers
# ---------------------------------------------------------------------------
app.include_router(health.router)     # GET /   GET /health
app.include_router(research.router)   # POST /research   POST /research/stream
app.include_router(chat.router)       # POST /chat
app.include_router(upload.router)     # POST /upload
app.include_router(history.router)    # GET  /history

logger.info("InsightAI API ready  —  project root: %s", _PROJECT_ROOT)
