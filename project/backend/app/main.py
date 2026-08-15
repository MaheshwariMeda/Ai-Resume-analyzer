"""
AI Resume Analyzer & Job Matcher -- FastAPI entrypoint.

Run with:  uvicorn app.main:app --reload
Docs at:   http://localhost:8000/docs
"""
import logging

from fastapi import FastAPI, Request, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.config import get_settings
from app.database import init_db
from app.api.routes import router as api_router

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("main")

settings = get_settings()

app = FastAPI(
    title="AI Resume Analyzer & Job Matcher API",
    description="Analyze resumes against job descriptions using AI.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_origin],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def on_startup():
    init_db()
    mode = "DEMO MODE (no OpenAI calls)" if not settings.ai_enabled else f"LIVE AI MODE ({settings.openai_model})"
    logger.info("AI Resume Analyzer starting up -- %s", mode)


@app.exception_handler(Exception)
async def unhandled_exception_handler(request: Request, exc: Exception):
    # Never leak stack traces to the client.
    logger.exception("Unhandled exception on %s", request.url.path)
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={"detail": "Something went wrong on our end. Please try again."},
    )


app.include_router(api_router, prefix="/api")


@app.get("/")
def root():
    return {"message": "AI Resume Analyzer & Job Matcher API", "docs": "/docs"}
