"""FastAPI dependencies for injection."""
from typing import Annotated
from fastapi import Depends, Request, Response
from database import Database, get_db
from session_backend import SessionBackend, get_session_backend


async def get_session_id(
    request: Request,
    response: Response,
    session_backend: Annotated[SessionBackend, Depends(get_session_backend)],
) -> str:
    """Get or create session ID for the request."""
    return await session_backend.get_or_create_session(request, response)


# Type aliases for cleaner dependency injection
DbDep = Annotated[Database, Depends(get_db)]
SessionDep = Annotated[str, Depends(get_session_id)]
