"""Categories API endpoints."""
from typing import List
from fastapi import APIRouter, HTTPException, status
from models import Category, CategoryCreate, CategoryUpdate
from services.storage import Storage
from dependencies import DbDep


router = APIRouter(prefix="/api/categories", tags=["categories"])


@router.get("", response_model=List[Category])
async def get_categories(db: DbDep):
    """Get all categories ordered by name."""
    storage = Storage(db)
    records = await storage.get_categories()

    return [
        Category(id=r["id"], name=r["name"], slug=r["slug"])
        for r in records
    ]


@router.post("", response_model=Category, status_code=status.HTTP_201_CREATED)
async def create_category(category_data: CategoryCreate, db: DbDep):
    """Create new category."""
    storage = Storage(db)

    try:
        record = await storage.create_category(
            name=category_data.name,
            slug=category_data.slug,
        )

        return Category(id=record["id"], name=record["name"], slug=record["slug"])
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Failed to create category: {str(e)}",
        )


@router.patch("/{category_id}", response_model=Category)
async def update_category(category_id: int, category_data: CategoryUpdate, db: DbDep):
    """Update category."""
    storage = Storage(db)

    # Build update data
    update_data = {}
    if category_data.name is not None:
        update_data["name"] = category_data.name
    if category_data.slug is not None:
        update_data["slug"] = category_data.slug

    record = await storage.update_category(category_id, update_data)

    if not record:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Category not found",
        )

    return Category(id=record["id"], name=record["name"], slug=record["slug"])


@router.delete("/{category_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_category(category_id: int, db: DbDep):
    """Delete category."""
    storage = Storage(db)
    success = await storage.delete_category(category_id)

    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Category not found",
        )

    return None
