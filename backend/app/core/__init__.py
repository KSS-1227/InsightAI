# backend/app/core/__init__.py
# AI engine package — agents, graph, prompts live here.
# Imports are intentionally lazy (inside functions in research_service.py)
# so the FastAPI process starts cleanly even before LLM packages are loaded.
