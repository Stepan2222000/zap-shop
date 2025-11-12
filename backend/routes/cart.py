"""Cart API endpoints."""
from typing import List
from fastapi import APIRouter, HTTPException, status, Request, Response
from models import CartItemCreate, CartItemUpdate
from services.storage import Storage
from services.transforms import transform_cart_item_record
from dependencies import DbDep, SessionDep


router = APIRouter(prefix="/api/cart", tags=["cart"])


@router.get("")
async def get_cart(session_id: SessionDep, db: DbDep):
    """Get cart items for current session."""
    storage = Storage(db)
    records = await storage.get_cart_items(session_id)

    # Transform cart items with product details
    cart_items = [transform_cart_item_record(r) for r in records]

    return cart_items


@router.post("", status_code=status.HTTP_201_CREATED)
async def add_to_cart(
    item_data: CartItemCreate,
    session_id: SessionDep,
    db: DbDep,
):
    """Add item to cart or update quantity if already exists."""
    storage = Storage(db)

    # Check if product exists
    product = await storage.get_product_by_id(item_data.product_id)
    if not product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found",
        )

    # Check if item already in cart
    existing_item = await storage.get_cart_item(session_id, item_data.product_id)

    if existing_item:
        # Update quantity (merge)
        new_quantity = existing_item["quantity"] + item_data.quantity
        record = await storage.update_cart_item_quantity(
            existing_item["id"], new_quantity
        )
    else:
        # Add new item
        record = await storage.add_cart_item(
            session_id=session_id,
            product_id=item_data.product_id,
            quantity=item_data.quantity,
            is_international=item_data.is_international_order,
        )

    return {
        "id": record["id"],
        "sessionId": record["session_id"],
        "productId": record["product_id"],
        "quantity": record["quantity"],
        "isInternationalOrder": record["is_international_order"],
        "addedAt": record["added_at"],
    }


@router.patch("/{item_id}")
async def update_cart_item(
    item_id: int,
    item_data: CartItemUpdate,
    session_id: SessionDep,
    db: DbDep,
):
    """Update cart item quantity or remove if quantity is 0."""
    storage = Storage(db)

    # Check if item exists and belongs to session
    existing_item = await storage.get_cart_item_by_id(item_id)
    if not existing_item:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Cart item not found",
        )

    if existing_item["session_id"] != session_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Cannot modify another session's cart item",
        )

    # If quantity is 0 or less, remove item
    if item_data.quantity <= 0:
        await storage.delete_cart_item(item_id)
        return {"message": "Item removed from cart"}

    # Update quantity
    record = await storage.update_cart_item_quantity(item_id, item_data.quantity)

    return {
        "id": record["id"],
        "sessionId": record["session_id"],
        "productId": record["product_id"],
        "quantity": record["quantity"],
        "isInternationalOrder": record["is_international_order"],
        "addedAt": record["added_at"],
    }


@router.delete("/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
async def remove_from_cart(
    item_id: int,
    session_id: SessionDep,
    db: DbDep,
):
    """Remove item from cart."""
    storage = Storage(db)

    # Check if item exists and belongs to session
    existing_item = await storage.get_cart_item_by_id(item_id)
    if not existing_item:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Cart item not found",
        )

    if existing_item["session_id"] != session_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Cannot remove another session's cart item",
        )

    await storage.delete_cart_item(item_id)
    return None


@router.delete("", status_code=status.HTTP_204_NO_CONTENT)
async def clear_cart(session_id: SessionDep, db: DbDep):
    """Clear all items from cart."""
    storage = Storage(db)
    await storage.clear_cart(session_id)
    return None
