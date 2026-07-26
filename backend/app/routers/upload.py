# backend/app/routers/upload.py
# POST /upload — placeholder for future PDF / document analysis.

import logging
from fastapi import APIRouter, UploadFile, File

logger = logging.getLogger("insightai.upload")
router = APIRouter(prefix="/upload", tags=["Upload (future)"])


@router.post("", summary="Upload a document for analysis (coming soon)")
async def upload(file: UploadFile = File(...)):
    """
    Future endpoint to accept PDF / DOCX files as additional research context.
    Currently a stub — returns 200 with `not_implemented` status.
    """
    logger.debug("POST /upload  filename=%r", file.filename)
    return {
        "status": "not_implemented",
        "message": "Document upload is on the roadmap.",
        "received": {
            "filename": file.filename,
            "content_type": file.content_type,
        },
    }
