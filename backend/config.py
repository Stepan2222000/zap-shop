"""Application configuration using Pydantic Settings."""
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application settings loaded from environment variables."""

    # Database
    database_url: str

    # Session
    session_secret: str = "your-secret-key-change-in-production"
    session_max_age: int = 30 * 24 * 60 * 60  # 30 days in seconds

    # Server
    port: int = 8000
    host: str = "0.0.0.0"
    env: str = "development"

    # CORS
    cors_origins: str = "http://localhost:5173,http://localhost:5000"

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
    )

    @property
    def cors_origins_list(self) -> list[str]:
        """Parse CORS origins from comma-separated string."""
        return [origin.strip() for origin in self.cors_origins.split(",")]

    @property
    def is_development(self) -> bool:
        """Check if running in development mode."""
        return self.env == "development"


# Global settings instance
settings = Settings()
