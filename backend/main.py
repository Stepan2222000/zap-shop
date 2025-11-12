"""FastAPI application entry point."""
import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI, status
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

from config import settings
from database import db
from session_backend import SessionBackend
import session_backend as sb_module
from middleware import (
    RequestLoggingMiddleware,
    setup_cors,
    validation_exception_handler,
    not_found_handler,
)

# Configure logging
logging.basicConfig(
    level=logging.INFO if settings.is_development else logging.WARNING,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
    datefmt="%Y-%m-%d %H:%M:%S",
)
logger = logging.getLogger(__name__)

# Import routers
from routes import brands, categories, vehicle_types, products, cart, settings as settings_route, sync


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan manager."""
    # Startup
    logger.info("Starting SmartRecipeBook FastAPI server...")
    logger.info(f"Environment: {settings.env}")
    logger.info(f"CORS origins: {settings.cors_origins_list}")

    # Connect to database
    await db.connect()

    # Initialize session backend
    sb_module.session_backend = SessionBackend(db)
    await sb_module.session_backend.ensure_session_table()
    logger.info("Session backend initialized")

    logger.info("Server is ready!")

    yield

    # Shutdown
    logger.info("Shutting down server...")
    await db.disconnect()
    logger.info("Server stopped")


# Create FastAPI app
app = FastAPI(
    title="SmartRecipeBook API",
    description="E-commerce API for automotive parts and accessories",
    version="1.0.0",
    lifespan=lifespan,
)

# Setup CORS
setup_cors(app, settings.cors_origins_list)

# Add middleware
app.add_middleware(RequestLoggingMiddleware)

# Add exception handlers
app.add_exception_handler(RequestValidationError, validation_exception_handler)
app.add_exception_handler(404, not_found_handler)

# Include routers
app.include_router(brands.router)
app.include_router(categories.router)
app.include_router(vehicle_types.router)
app.include_router(products.router)
app.include_router(cart.router)
app.include_router(settings_route.router)
app.include_router(sync.router)


@app.get("/", include_in_schema=False)
async def root():
    """Root endpoint."""
    return {
        "message": "SmartRecipeBook API",
        "version": "1.0.0",
        "docs": "/docs",
    }


@app.get("/health", include_in_schema=False)
async def health_check():
    """Health check endpoint with database connectivity check."""
    health_status = {
        "status": "healthy",
        "environment": settings.env,
        "database": "unknown"
    }

    try:
        # Try to query database
        await db.fetch_val("SELECT 1")
        health_status["database"] = "connected"
    except Exception as e:
        health_status["status"] = "unhealthy"
        health_status["database"] = f"disconnected: {str(e)}"
        logger.error(f"Health check failed: {e}")

    return health_status


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(
        "main:app",
        host=settings.host,
        port=settings.port,
        reload=settings.is_development,
    )
