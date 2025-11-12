"""FastAPI middleware for logging and error handling."""
import time
import logging
from typing import Callable
from fastapi import Request, Response, status
from fastapi.responses import JSONResponse
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.middleware.cors import CORSMiddleware

logger = logging.getLogger(__name__)


class RequestLoggingMiddleware(BaseHTTPMiddleware):
    """Middleware for logging API requests (similar to Express logger)."""

    async def dispatch(self, request: Request, call_next: Callable) -> Response:
        """Log request and response details."""
        # Only log API requests
        if not request.url.path.startswith("/api"):
            return await call_next(request)

        # Start timer
        start_time = time.time()

        # Process request
        response = await call_next(request)

        # Calculate duration
        duration_ms = int((time.time() - start_time) * 1000)

        # Format log message
        method = request.method
        path = request.url.path
        status_code = response.status_code

        # Log with appropriate level
        log_msg = f"{method} {path} {status_code} in {duration_ms}ms"

        if status_code >= 500:
            logger.error(log_msg)
        elif status_code >= 400:
            logger.warning(log_msg)
        else:
            logger.info(log_msg)

        return response


def setup_cors(app, origins: list[str]):
    """Setup CORS middleware."""
    app.add_middleware(
        CORSMiddleware,
        allow_origins=origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )


async def not_found_handler(request: Request, exc) -> JSONResponse:
    """Handle 404 Not Found errors."""
    return JSONResponse(
        status_code=status.HTTP_404_NOT_FOUND,
        content={"error": "Not found"},
    )


async def validation_exception_handler(request: Request, exc) -> JSONResponse:
    """Handle Pydantic validation errors."""
    from fastapi.exceptions import RequestValidationError

    return JSONResponse(
        status_code=status.HTTP_400_BAD_REQUEST,
        content={
            "error": "Validation error",
            "details": exc.errors(),
        },
    )


async def generic_exception_handler(request: Request, exc: Exception) -> JSONResponse:
    """Handle generic exceptions."""
    logger.error(f"Unhandled exception: {type(exc).__name__}: {str(exc)}", exc_info=True)

    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={
            "error": "Internal server error",
            "message": str(exc),
        },
    )


class ErrorHandlerMiddleware(BaseHTTPMiddleware):
    """Middleware for catching and handling errors."""

    async def dispatch(self, request: Request, call_next: Callable) -> Response:
        """Catch exceptions and return appropriate error responses."""
        try:
            response = await call_next(request)
            return response
        except Exception as exc:
            return await generic_exception_handler(request, exc)
