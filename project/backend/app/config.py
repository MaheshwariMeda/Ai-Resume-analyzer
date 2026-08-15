"""
Centralized application configuration.
Reads from environment variables / .env file so secrets never live in code.
"""
from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    demo_mode: bool = True
    openai_api_key: str = ""
    openai_model: str = "gpt-4o-mini"

    database_url: str = "sqlite:///./resume_analyzer.db"

    frontend_origin: str = "http://localhost:3000"

    max_pdf_size_mb: int = 5

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

    @property
    def max_pdf_size_bytes(self) -> int:
        return self.max_pdf_size_mb * 1024 * 1024

    @property
    def ai_enabled(self) -> bool:
        """Real AI is only used if demo mode is off AND a key is actually present."""
        return (not self.demo_mode) and bool(self.openai_api_key)


@lru_cache
def get_settings() -> Settings:
    return Settings()
