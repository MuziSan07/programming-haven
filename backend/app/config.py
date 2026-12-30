from functools import lru_cache
from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

BACKEND_DIR = Path(__file__).resolve().parent.parent
ROOT_DIR = BACKEND_DIR.parent


class Settings(BaseSettings):
    # Repo-root .env first, backend/.env overrides it; real env vars override both.
    model_config = SettingsConfigDict(env_file=(ROOT_DIR / ".env", BACKEND_DIR / ".env"), extra="ignore")

    groq_api_key: str = ""
    groq_model: str = "openai/gpt-oss-120b"
    groq_fast_model: str = "openai/gpt-oss-20b"
    groq_whisper_model: str = "whisper-large-v3-turbo"
    groq_tts_model: str = "canopylabs/orpheus-v1-english"
    groq_tts_voice: str = "troy"
    groq_base_url: str = "https://api.groq.com/openai/v1"

    # Local fallback when Groq is unavailable or rate limited. Empty URL disables it.
    ollama_url: str = "http://localhost:11434"
    ollama_model: str = "qwen2.5-coder:latest"

    database_url: str = f"sqlite:///{(BACKEND_DIR / 'haven.db').as_posix()}"

    jwt_secret: str = "change-me-to-a-long-random-string"
    jwt_expire_minutes: int = 60 * 24 * 7

    cors_origins: str = "http://localhost:3000"
    # Comma-separated emails that get the admin panel on sign-up (or run `python -m app.make_admin <email>`)
    admin_emails: str = ""
    groq_vision_model: str = "qwen/qwen3.8-27b"

    # Uploaded books (PDF / EPUB) live on disk here, outside git
    books_dir: str = (BACKEND_DIR / "uploads" / "books").as_posix()
    max_book_mb: int = 200

    # Job seekers' resumes, outside git
    resumes_dir: str = (BACKEND_DIR / "uploads" / "resumes").as_posix()
    max_resume_mb: int = 5

    # Outgoing email (verification codes). Email stays off until SMTP_HOST and SMTP_FROM are set,
    # and while it is off new accounts are verified automatically.
    smtp_host: str = ""
    smtp_port: int = 587
    # "starttls" (port 587), "ssl" (port 465) or "none" (local test servers only)
    smtp_security: str = "starttls"
    smtp_user: str = ""
    smtp_password: str = ""
    smtp_from: str = ""
    smtp_from_name: str = "Programmers Heaven"
    verify_code_minutes: int = 15

    # Subscription plans. Off during the beta: everyone keeps full access.
    plans_enabled: bool = False
    interviews_per_month: int = 20  # Diamond members; job application interviews don't count

    # Code runner limits
    run_timeout_seconds: float = 5.0
    run_memory_mb: int = 256
    # Linux user that submitted code runs as when the API runs as root (the Docker image sets it)
    run_as_user: str = ""

    @property
    def cors_origin_list(self) -> list[str]:
        return [o.strip() for o in self.cors_origins.split(",") if o.strip()]

    @property
    def admin_email_set(self) -> set[str]:
        return {e.strip().lower() for e in self.admin_emails.split(",") if e.strip()}

    @property
    def ai_enabled(self) -> bool:
        return bool(self.groq_api_key)


@lru_cache
def get_settings() -> Settings:
    return Settings()
