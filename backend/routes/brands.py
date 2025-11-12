"""Brands API endpoints."""
from typing import List
from fastapi import APIRouter, HTTPException, status, Depends
from models import Brand, BrandCreate, BrandUpdate
from services.storage import Storage, get_storage
from dependencies import DbDep


router = APIRouter(prefix="/api/brands", tags=["brands"])


@router.get("", response_model=List[Brand])
async def get_brands(db: DbDep):
    """Get all brands ordered by name."""
    storage = Storage(db)
    records = await storage.get_brands()

    return [
        Brand(
            id=r["id"],
            name=r["name"],
            slug=r["slug"],
            logoUrl=r["logo_url"],
            productCount=r["product_count"],
        )
        for r in records
    ]


@router.get("/{slug}", response_model=Brand)
async def get_brand_by_slug(slug: str, db: DbDep):
    """Get brand by slug."""
    storage = Storage(db)
    record = await storage.get_brand_by_slug(slug)

    if not record:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Brand not found",
        )

    return Brand(
        id=record["id"],
        name=record["name"],
        slug=record["slug"],
        logoUrl=record["logo_url"],
        productCount=record["product_count"],
    )


@router.post("", response_model=Brand, status_code=status.HTTP_201_CREATED)
async def create_brand(brand_data: BrandCreate, db: DbDep):
    """Create new brand."""
    storage = Storage(db)

    try:
        record = await storage.create_brand(
            name=brand_data.name,
            slug=brand_data.slug,
            logo_url=brand_data.logo_url,
        )

        return Brand(
            id=record["id"],
            name=record["name"],
            slug=record["slug"],
            logoUrl=record["logo_url"],
            productCount=record["product_count"],
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Failed to create brand: {str(e)}",
        )


@router.patch("/{brand_id}", response_model=Brand)
async def update_brand(brand_id: int, brand_data: BrandUpdate, db: DbDep):
    """Update brand."""
    storage = Storage(db)

    # Build update data (exclude None values)
    update_data = {}
    if brand_data.name is not None:
        update_data["name"] = brand_data.name
    if brand_data.slug is not None:
        update_data["slug"] = brand_data.slug
    if brand_data.logo_url is not None:
        update_data["logo_url"] = brand_data.logo_url

    record = await storage.update_brand(brand_id, update_data)

    if not record:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Brand not found",
        )

    return Brand(
        id=record["id"],
        name=record["name"],
        slug=record["slug"],
        logoUrl=record["logo_url"],
        productCount=record["product_count"],
    )


@router.delete("/{brand_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_brand(brand_id: int, db: DbDep):
    """Delete brand."""
    storage = Storage(db)
    success = await storage.delete_brand(brand_id)

    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Brand not found",
        )

    return None
