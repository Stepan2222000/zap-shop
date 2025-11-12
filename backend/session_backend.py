"""PostgreSQL session backend for cart management."""
import json
import secrets
from datetime import datetime, timedelta
from typing import Optional, Dict, Any
from fastapi import Request, Response
from config import settings
from database import Database


class SessionBackend:
    """PostgreSQL-backed session management."""

    def __init__(self, db: Database):
        self.db = db
        self.cookie_name = "sessionid"
        self.max_age = settings.session_max_age

    async def ensure_session_table(self):
        """Create cart_sessions table if it doesn't exist."""
        query = """
        CREATE TABLE IF NOT EXISTS cart_sessions (
            id TEXT PRIMARY KEY,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        """
        await self.db.execute(query)

    def _generate_session_id(self) -> str:
        """Generate secure random session ID."""
        return secrets.token_urlsafe(32)

    async def get_session_id(self, request: Request) -> Optional[str]:
        """Get session ID from cookie."""
        return request.cookies.get(self.cookie_name)

    async def create_session(self, response: Response) -> str:
        """Create new session and set cookie."""
        session_id = self._generate_session_id()

        # Insert into database
        query = """
        INSERT INTO cart_sessions (id, created_at, updated_at)
        VALUES ($1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
        """
        await self.db.execute(query, session_id)

        # Set cookie
        response.set_cookie(
            key=self.cookie_name,
            value=session_id,
            max_age=self.max_age,
            httponly=True,
            samesite="lax",
            secure=settings.env == "production",  # Secure only in production
        )

        return session_id

    async def get_or_create_session(
        self, request: Request, response: Response
    ) -> str:
        """Get existing session or create new one."""
        session_id = await self.get_session_id(request)

        if session_id:
            # Check if session exists in database
            query = "SELECT id FROM cart_sessions WHERE id = $1"
            result = await self.db.fetch_one(query, session_id)

            if result:
                # Update session timestamp
                update_query = """
                UPDATE cart_sessions
                SET updated_at = CURRENT_TIMESTAMP
                WHERE id = $1
                """
                await self.db.execute(update_query, session_id)
                return session_id

        # Create new session
        return await self.create_session(response)

    async def delete_session(self, session_id: str):
        """Delete session from database (will cascade delete cart items)."""
        query = "DELETE FROM cart_sessions WHERE id = $1"
        await self.db.execute(query, session_id)

    async def cleanup_old_sessions(self, days: int = 30):
        """Remove sessions older than specified days."""
        query = """
        DELETE FROM cart_sessions
        WHERE updated_at < CURRENT_TIMESTAMP - INTERVAL '1 day' * $1
        """
        result = await self.db.execute(query, days)
        return result


# Global session backend instance (will be initialized in main.py)
session_backend: Optional[SessionBackend] = None


def get_session_backend() -> SessionBackend:
    """FastAPI dependency for session backend."""
    if session_backend is None:
        raise RuntimeError("Session backend not initialized")
    return session_backend
