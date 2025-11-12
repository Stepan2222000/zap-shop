"""Site Settings API endpoints."""
from typing import List
from fastapi import APIRouter, HTTPException, status
from models import SiteSetting, SiteSettingCreate
from services.storage import Storage
from dependencies import DbDep


router = APIRouter(prefix="/api/settings", tags=["settings"])


@router.get("", response_model=List[SiteSetting])
async def get_all_settings(db: DbDep):
    """Get all site settings."""
    storage = Storage(db)
    records = await storage.get_all_settings()

    return [
        SiteSetting(
            key=r["key"],
            value=r["value"],
            description=r["description"],
            updatedAt=r["updated_at"],
        )
        for r in records
    ]


@router.get("/{key}", response_model=SiteSetting)
async def get_setting(key: str, db: DbDep):
    """Get specific setting by key."""
    storage = Storage(db)
    record = await storage.get_setting(key)

    if not record:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Setting not found",
        )

    return SiteSetting(
        key=record["key"],
        value=record["value"],
        description=record["description"],
        updatedAt=record["updated_at"],
    )


@router.post("", response_model=SiteSetting, status_code=status.HTTP_201_CREATED)
async def create_or_update_setting(setting_data: SiteSettingCreate, db: DbDep):
    """Create or update setting (upsert)."""
    storage = Storage(db)

    try:
        record = await storage.upsert_setting(
            key=setting_data.key,
            value=setting_data.value,
            description=setting_data.description,
        )

        return SiteSetting(
            key=record["key"],
            value=record["value"],
            description=record["description"],
            updatedAt=record["updated_at"],
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Failed to save setting: {str(e)}",
        )


@router.delete("/{key}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_setting(key: str, db: DbDep):
    """Delete setting."""
    storage = Storage(db)
    success = await storage.delete_setting(key)

    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Setting not found",
        )

    return None
