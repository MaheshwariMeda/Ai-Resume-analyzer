"""
Pydantic schemas used both for FastAPI request/response validation and
for strictly validating the JSON that comes back from the AI model.
"""
from datetime import datetime
from typing import List, Optional

from pydantic import BaseModel, Field, field_validator


# ---------------------------------------------------------------------------
# Building blocks
# ---------------------------------------------------------------------------

class ImprovementItem(BaseModel):
    current: str
    improved: str
    reason: str = ""


class InterviewQuestion(BaseModel):
    category: str  # "technical" | "project" | "behavioral" | "job_specific"
    question: str
    difficulty: str = "Medium"  # "Easy" | "Medium" | "Hard"
    suggested_answer: str = ""
    key_points: List[str] = Field(default_factory=list)


# ---------------------------------------------------------------------------
# The core AI analysis payload (strict JSON contract with the model)
# ---------------------------------------------------------------------------

class AIAnalysisResult(BaseModel):
    overall_score: int = Field(ge=0, le=100)
    match_percentage: int = Field(ge=0, le=100)
    ats_score: int = Field(ge=0, le=100)
    skills_match_score: int = Field(ge=0, le=100)
    experience_match_score: int = Field(ge=0, le=100)

    summary: str

    matching_skills: List[str] = Field(default_factory=list)
    missing_skills: List[str] = Field(default_factory=list)

    strengths: List[str] = Field(default_factory=list)
    weaknesses: List[str] = Field(default_factory=list)

    keywords_found: List[str] = Field(default_factory=list)
    keywords_missing: List[str] = Field(default_factory=list)
    keyword_coverage_percentage: int = Field(ge=0, le=100, default=0)

    experience_match: str = ""
    education_match: str = ""
    tailored_resume: str = ""

    improvements: List[ImprovementItem] = Field(default_factory=list)
    interview_questions: List[InterviewQuestion] = Field(default_factory=list)

    @field_validator("overall_score", "match_percentage", "ats_score",
                      "skills_match_score", "experience_match_score", mode="before")
    @classmethod
    def clamp_scores(cls, v):
        try:
            v = int(v)
        except (TypeError, ValueError):
            return 0
        return max(0, min(100, v))


# ---------------------------------------------------------------------------
# API request/response models
# ---------------------------------------------------------------------------

class AnalyzeResponse(BaseModel):
    id: str
    resume_filename: str
    job_title: Optional[str] = None
    created_at: datetime
    analysis: AIAnalysisResult

    class Config:
        from_attributes = True


class HistoryItem(BaseModel):
    id: str
    resume_filename: str
    job_title: Optional[str] = None
    overall_score: int
    match_percentage: int
    created_at: datetime

    class Config:
        from_attributes = True


class InterviewQuestionsRequest(BaseModel):
    resume_text: str
    job_description: str
    missing_skills: List[str] = Field(default_factory=list)


class InterviewQuestionsResponse(BaseModel):
    questions: List[InterviewQuestion]


class ImproveResumeRequest(BaseModel):
    resume_text: str
    job_description: str


class ImproveResumeResponse(BaseModel):
    improvements: List[ImprovementItem]


class HealthResponse(BaseModel):
    status: str


class ErrorResponse(BaseModel):
    detail: str
