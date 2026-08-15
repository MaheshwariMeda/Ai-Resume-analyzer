"""
All API endpoints for the AI Resume Analyzer & Job Matcher.
"""
import logging

from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Analysis
from app.schemas import (
    AnalyzeResponse,
    HistoryItem,
    InterviewQuestionsRequest,
    InterviewQuestionsResponse,
    ImproveResumeRequest,
    ImproveResumeResponse,
    HealthResponse,
    AIAnalysisResult,
)
from app.services.pdf_service import extract_text_from_pdf, PDFExtractionError
from app.services.ai_service import (
    analyze_resume,
    generate_interview_questions,
    improve_resume,
    AIServiceError,
)
from app.utils.security import validate_pdf_upload, validate_pdf_size, validate_job_description

logger = logging.getLogger("api")

router = APIRouter()


@router.get("/health", response_model=HealthResponse, tags=["system"])
def health_check():
    return {"status": "healthy"}


@router.post("/analyze", response_model=AnalyzeResponse, tags=["analysis"])
async def analyze(
    resume: UploadFile = File(...),
    job_description: str = Form(...),
    job_title: str = Form(""),
    db: Session = Depends(get_db),
):
    validate_pdf_upload(resume)
    file_bytes = await resume.read()
    validate_pdf_size(file_bytes)
    job_description = validate_job_description(job_description)

    try:
        resume_text = extract_text_from_pdf(file_bytes)
    except PDFExtractionError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(exc))

    try:
        result: AIAnalysisResult = analyze_resume(resume_text, job_description)
    except AIServiceError as exc:
        raise HTTPException(status_code=status.HTTP_502_BAD_GATEWAY, detail=str(exc))

    record = Analysis(
        resume_filename=resume.filename or "resume.pdf",
        job_title=job_title.strip() or None,
        job_description=job_description,
        overall_score=result.overall_score,
        match_percentage=result.match_percentage,
        analysis_json=result.model_dump(),
    )
    db.add(record)
    db.commit()
    db.refresh(record)

    return AnalyzeResponse(
        id=record.id,
        resume_filename=record.resume_filename,
        job_title=record.job_title,
        created_at=record.created_at,
        analysis=result,
    )


@router.post("/interview-questions", response_model=InterviewQuestionsResponse, tags=["analysis"])
def interview_questions(payload: InterviewQuestionsRequest):
    try:
        questions = generate_interview_questions(
            payload.resume_text, payload.job_description, payload.missing_skills
        )
    except AIServiceError as exc:
        raise HTTPException(status_code=status.HTTP_502_BAD_GATEWAY, detail=str(exc))
    return InterviewQuestionsResponse(questions=questions)


@router.post("/improve-resume", response_model=ImproveResumeResponse, tags=["analysis"])
def improve(payload: ImproveResumeRequest):
    try:
        improvements = improve_resume(payload.resume_text, payload.job_description)
    except AIServiceError as exc:
        raise HTTPException(status_code=status.HTTP_502_BAD_GATEWAY, detail=str(exc))
    return ImproveResumeResponse(improvements=improvements)


@router.get("/history", response_model=list[HistoryItem], tags=["history"])
def get_history(db: Session = Depends(get_db)):
    records = db.query(Analysis).order_by(Analysis.created_at.desc()).all()
    return records


@router.get("/history/{analysis_id}", response_model=AnalyzeResponse, tags=["history"])
def get_history_item(analysis_id: str, db: Session = Depends(get_db)):
    record = db.query(Analysis).filter(Analysis.id == analysis_id).first()
    if not record:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Analysis not found.")
    return AnalyzeResponse(
        id=record.id,
        resume_filename=record.resume_filename,
        job_title=record.job_title,
        created_at=record.created_at,
        analysis=AIAnalysisResult(**record.analysis_json),
    )


@router.delete("/history/{analysis_id}", status_code=status.HTTP_204_NO_CONTENT, tags=["history"])
def delete_history_item(analysis_id: str, db: Session = Depends(get_db)):
    record = db.query(Analysis).filter(Analysis.id == analysis_id).first()
    if not record:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Analysis not found.")
    db.delete(record)
    db.commit()
    return None
