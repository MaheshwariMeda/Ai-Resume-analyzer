"""
AI service layer.

This is the ONLY place that talks to an LLM provider. If you ever want to
swap OpenAI for Anthropic, Gemini, etc., you only need to change this file --
callers (the API routes) only ever see AIAnalysisResult / InterviewQuestion /
ImprovementItem, never raw provider responses.

Demo Mode: when settings.ai_enabled is False (no key, or DEMO_MODE=true),
every method returns realistic canned data instead of calling out to OpenAI.
This keeps the whole product usable with zero setup and zero cost.
"""
import json
import logging
from typing import List

from openai import OpenAI
from pydantic import ValidationError

from app.config import get_settings
from app.schemas import AIAnalysisResult, InterviewQuestion, ImprovementItem
from app.services import demo_data

logger = logging.getLogger("ai_service")

settings = get_settings()


class AIServiceError(Exception):
    """Raised when the AI provider fails or returns something we can't use."""


def _client() -> OpenAI:
    return OpenAI(api_key=settings.openai_api_key)


def _safe_json_parse(raw: str) -> dict:
    """AI models sometimes wrap JSON in markdown fences -- strip those first."""
    cleaned = raw.strip()
    if cleaned.startswith("```"):
        cleaned = cleaned.strip("`")
        if cleaned.startswith("json"):
            cleaned = cleaned[4:]
    try:
        return json.loads(cleaned)
    except json.JSONDecodeError as exc:
        raise AIServiceError("The AI returned a response that wasn't valid JSON.") from exc


ANALYSIS_SYSTEM_PROMPT = """You are an expert technical recruiter and resume/ATS \
analysis engine. You compare a resume against a job description and return your \
analysis as STRICT JSON only -- no markdown, no commentary, no explanations outside \
the JSON object.

Return an object with EXACTLY these keys:
overall_score (0-100 int), match_percentage (0-100 int), ats_score (0-100 int),
skills_match_score (0-100 int), experience_match_score (0-100 int),
summary (string, 2-3 sentences), matching_skills (string array),
missing_skills (string array), strengths (string array, 3-5 items),
weaknesses (string array, 2-4 items), keywords_found (string array),
keywords_missing (string array), keyword_coverage_percentage (0-100 int),
experience_match (string, 1-2 sentences), education_match (string, 1 sentence),
improvements (array of {current, improved, reason}, 3-5 items rewriting weak \
resume bullet points found in the resume text into stronger, quantified bullets),
interview_questions (array of {category, question, difficulty, suggested_answer, \
key_points} where category is one of "technical", "project", "behavioral", \
"job_specific" -- include 10 technical, 5 project, 5 behavioral, 5 job_specific).

Be honest and specific. Base missing_skills and keywords_missing on skills that \
are explicitly relevant to the job description but not evidenced in the resume.
"""


def analyze_resume(resume_text: str, job_description: str) -> AIAnalysisResult:
    if not settings.ai_enabled:
        return demo_data.build_demo_analysis()

    user_prompt = f"""RESUME TEXT:
---
{resume_text[:12000]}
---

JOB DESCRIPTION:
---
{job_description[:6000]}
---

Return the full JSON analysis described in your instructions."""

    try:
        response = _client().chat.completions.create(
            model=settings.openai_model,
            messages=[
                {"role": "system", "content": ANALYSIS_SYSTEM_PROMPT},
                {"role": "user", "content": user_prompt},
            ],
            response_format={"type": "json_object"},
            temperature=0.4,
        )
        raw = response.choices[0].message.content
    except Exception as exc:
        logger.exception("OpenAI call failed during analyze_resume")
        raise AIServiceError(
            "We couldn't reach the AI service right now. Please try again shortly."
        ) from exc

    data = _safe_json_parse(raw)

    try:
        return AIAnalysisResult(**data)
    except ValidationError as exc:
        logger.error("AI response failed schema validation: %s", exc)
        raise AIServiceError(
            "The AI returned an unexpected response format. Please try again."
        ) from exc


INTERVIEW_SYSTEM_PROMPT = """You are an expert technical interviewer. Given a resume, \
a job description, and a list of missing skills, generate interview questions as \
STRICT JSON only: {"questions": [{"category", "question", "difficulty", \
"suggested_answer", "key_points"}]}. category must be one of "technical", \
"project", "behavioral", "job_specific". Include 10 technical, 5 project, \
5 behavioral, 5 job_specific questions (25 total)."""


def generate_interview_questions(
    resume_text: str, job_description: str, missing_skills: List[str]
) -> List[InterviewQuestion]:
    if not settings.ai_enabled:
        return demo_data.build_demo_analysis().interview_questions

    user_prompt = f"""RESUME TEXT:
---
{resume_text[:8000]}
---
JOB DESCRIPTION:
---
{job_description[:4000]}
---
MISSING SKILLS: {", ".join(missing_skills) if missing_skills else "none identified"}
"""
    try:
        response = _client().chat.completions.create(
            model=settings.openai_model,
            messages=[
                {"role": "system", "content": INTERVIEW_SYSTEM_PROMPT},
                {"role": "user", "content": user_prompt},
            ],
            response_format={"type": "json_object"},
            temperature=0.5,
        )
        raw = response.choices[0].message.content
    except Exception as exc:
        logger.exception("OpenAI call failed during generate_interview_questions")
        raise AIServiceError(
            "We couldn't reach the AI service right now. Please try again shortly."
        ) from exc

    data = _safe_json_parse(raw)
    try:
        questions = data.get("questions", [])
        return [InterviewQuestion(**q) for q in questions]
    except ValidationError as exc:
        logger.error("AI interview-questions response failed validation: %s", exc)
        raise AIServiceError(
            "The AI returned an unexpected response format. Please try again."
        ) from exc


IMPROVE_SYSTEM_PROMPT = """You are an expert resume writer. Given a resume and a \
job description, identify 3-6 weak or vague bullet points from the resume and \
rewrite each into a strong, quantified, achievement-focused version tailored to \
the job description. Return STRICT JSON only: {"improvements": [{"current", \
"improved", "reason"}]}."""


def improve_resume(resume_text: str, job_description: str) -> List[ImprovementItem]:
    if not settings.ai_enabled:
        return demo_data.build_demo_analysis().improvements

    user_prompt = f"""RESUME TEXT:
---
{resume_text[:8000]}
---
JOB DESCRIPTION:
---
{job_description[:4000]}
---"""
    try:
        response = _client().chat.completions.create(
            model=settings.openai_model,
            messages=[
                {"role": "system", "content": IMPROVE_SYSTEM_PROMPT},
                {"role": "user", "content": user_prompt},
            ],
            response_format={"type": "json_object"},
            temperature=0.5,
        )
        raw = response.choices[0].message.content
    except Exception as exc:
        logger.exception("OpenAI call failed during improve_resume")
        raise AIServiceError(
            "We couldn't reach the AI service right now. Please try again shortly."
        ) from exc

    data = _safe_json_parse(raw)
    try:
        items = data.get("improvements", [])
        return [ImprovementItem(**i) for i in items]
    except ValidationError as exc:
        logger.error("AI improve-resume response failed validation: %s", exc)
        raise AIServiceError(
            "The AI returned an unexpected response format. Please try again."
        ) from exc
