"""Vehicle Types API endpoints."""
from typing import List
from fastapi import APIRouter, HTTPException, status
from models import VehicleType, VehicleTypeCreate, VehicleTypeUpdate
from services.storage import Storage
from dependencies import DbDep


router = APIRouter(prefix="/api/vehicle-types", tags=["vehicle-types"])


@router.get("", response_model=List[VehicleType])
async def get_vehicle_types(db: DbDep):
    """Get all vehicle types ordered by name."""
    storage = Storage(db)
    records = await storage.get_vehicle_types()

    return [
        VehicleType(id=r["id"], name=r["name"], slug=r["slug"])
        for r in records
    ]


@router.post("", response_model=VehicleType, status_code=status.HTTP_201_CREATED)
async def create_vehicle_type(type_data: VehicleTypeCreate, db: DbDep):
    """Create new vehicle type."""
    storage = Storage(db)

    try:
        record = await storage.create_vehicle_type(
            name=type_data.name,
            slug=type_data.slug,
        )

        return VehicleType(id=record["id"], name=record["name"], slug=record["slug"])
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Failed to create vehicle type: {str(e)}",
        )


@router.patch("/{type_id}", response_model=VehicleType)
async def update_vehicle_type(type_id: int, type_data: VehicleTypeUpdate, db: DbDep):
    """Update vehicle type."""
    storage = Storage(db)

    # Build update data
    update_data = {}
    if type_data.name is not None:
        update_data["name"] = type_data.name
    if type_data.slug is not None:
        update_data["slug"] = type_data.slug

    record = await storage.update_vehicle_type(type_id, update_data)

    if not record:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Vehicle type not found",
        )

    return VehicleType(id=record["id"], name=record["name"], slug=record["slug"])


@router.delete("/{type_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_vehicle_type(type_id: int, db: DbDep):
    """Delete vehicle type."""
    storage = Storage(db)
    success = await storage.delete_vehicle_type(type_id)

    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Vehicle type not found",
        )

    return None
