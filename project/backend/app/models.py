"""
SQLAlchemy ORM models.
We do NOT persist the raw PDF bytes -- only the extracted text length /
filename metadata plus the AI's JSON output, which is everything the
frontend needs to redisplay a past analysis.
"""
import uuid
from datetime import datetime

from sqlalchemy import Column, String, Integer, Text, DateTime, JSON

from app.database import Base


def gen_id() -> str:
    return str(uuid.uuid4())


class Analysis(Base):
    __tablename__ = "analyses"

    id = Column(String, primary_key=True, default=gen_id)
    resume_filename = Column(String, nullable=False)
    job_title = Column(String, nullable=True)
    job_description = Column(Text, nullable=False)

    overall_score = Column(Integer, nullable=False, default=0)
    match_percentage = Column(Integer, nullable=False, default=0)

    # Full structured AI result stored as JSON so the history/detail views
    # can reconstruct the entire dashboard without re-calling the AI.
    analysis_json = Column(JSON, nullable=False)

    created_at = Column(DateTime, default=datetime.utcnow)
