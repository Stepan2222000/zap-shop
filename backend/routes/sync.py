"""External database synchronization endpoints."""
from fastapi import APIRouter, HTTPException, status
from models import SyncConnectionTest, SyncProductsResponse
from services.storage import Storage
from services.external_db import test_external_connection, sync_external_products
from dependencies import DbDep


router = APIRouter(prefix="/api/sync", tags=["sync"])


async def get_connection_settings(storage: Storage) -> dict:
    """Get external database connection settings from site_settings."""
    host_record = await storage.get_setting("external_db_host")
    port_record = await storage.get_setting("external_db_port")
    database_record = await storage.get_setting("external_db_database")
    user_record = await storage.get_setting("external_db_user")
    password_record = await storage.get_setting("external_db_password")

    if not all([host_record, port_record, database_record, user_record, password_record]):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="External database connection settings not configured",
        )

    return {
        "host": host_record["value"],
        "port": port_record["value"],
        "database": database_record["value"],
        "user": user_record["value"],
        "password": password_record["value"],
    }


@router.post("/test-connection", response_model=SyncConnectionTest)
async def test_connection(db: DbDep):
    """Test connection to external database."""
    storage = Storage(db)

    try:
        settings = await get_connection_settings(storage)
        result = await test_external_connection(**settings)

        if not result["success"]:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=result["message"],
            )

        return SyncConnectionTest(**result)

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Connection test failed: {str(e)}",
        )


@router.post("/products", response_model=SyncProductsResponse)
async def sync_products(db: DbDep):
    """Synchronize products from external database."""
    storage = Storage(db)

    try:
        settings = await get_connection_settings(storage)

        # Run synchronization
        stats = await sync_external_products(storage, **settings)

        return SyncProductsResponse(
            success=True,
            brandsCreated=stats["brands_created"],
            categoriesCreated=stats["categories_created"],
            vehicleTypesCreated=stats["vehicle_types_created"],
            productsCreated=stats["products_created"],
            productsUpdated=stats["products_updated"],
            productsSkipped=stats["products_skipped"],
            totalSmartProducts=stats["total_smart_products"],
        )

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Sync failed: {str(e)}",
        )
