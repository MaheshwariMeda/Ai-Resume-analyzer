"""
Small, focused security/validation helpers used by the API routes.
"""
from fastapi import UploadFile, HTTPException, status

from app.config import get_settings

settings = get_settings()

ALLOWED_CONTENT_TYPES = {"application/pdf"}
MAX_JOB_DESCRIPTION_CHARS = 20000


def validate_pdf_upload(file: UploadFile) -> None:
    if file.content_type not in ALLOWED_CONTENT_TYPES and not (
        file.filename or ""
    ).lower().endswith(".pdf"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Only PDF files are supported. Please upload your resume as a .pdf file.",
        )


def validate_pdf_size(file_bytes: bytes) -> None:
    if len(file_bytes) == 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="The uploaded file is empty.",
        )
    if len(file_bytes) > settings.max_pdf_size_bytes:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail=f"PDF is too large. Maximum size is {settings.max_pdf_size_mb}MB.",
        )


def validate_job_description(text: str) -> str:
    text = (text or "").strip()
    if not text:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Job description cannot be empty.",
        )
    if len(text) > MAX_JOB_DESCRIPTION_CHARS:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Job description is too long.",
        )
    return text
