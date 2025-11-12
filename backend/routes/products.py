"""Products API endpoints."""
from typing import List, Optional
from fastapi import APIRouter, HTTPException, status, Query, Depends
from models import (
    ProductResponse,
    ProductListResponse,
    ProductCreate,
    ProductUpdate,
    CompatibleModel,
    CompatibleModelCreate,
)
from services.storage import Storage
from services.transforms import transform_products, transform_product_record
from services.search import search_products
from dependencies import DbDep


router = APIRouter(prefix="/api/products", tags=["products"])


@router.get("", response_model=ProductListResponse)
async def get_products(
    db: DbDep,
    brandId: Optional[int] = Query(None, alias="brandId"),
    categoryId: Optional[int] = Query(None, alias="categoryId"),
    vehicleTypeId: Optional[int] = Query(None, alias="vehicleTypeId"),
    minPrice: Optional[float] = Query(None, alias="minPrice"),
    maxPrice: Optional[float] = Query(None, alias="maxPrice"),
    inStock: Optional[bool] = Query(None, alias="inStock"),
    limit: int = Query(20, ge=1, le=100),
    offset: int = Query(0, ge=0),
):
    """Get products with filters and pagination."""
    storage = Storage(db)

    result = await storage.get_products(
        brand_id=brandId,
        category_id=categoryId,
        vehicle_type_id=vehicleTypeId,
        min_price=minPrice,
        max_price=maxPrice,
        in_stock=inStock,
        limit=limit,
        offset=offset,
    )

    # Transform products with brand names and compatible models
    products = await transform_products(
        result["products"], storage, include_compatible_models=True
    )

    return ProductListResponse(products=products, total=result["total"])


@router.get("/featured", response_model=List[ProductResponse])
async def get_featured_products(
    db: DbDep,
    limit: int = Query(8, ge=1, le=50),
):
    """Get featured products (in stock, ordered by created_at)."""
    storage = Storage(db)
    records = await storage.get_featured_products(limit)

    # Transform products
    products = await transform_products(records, storage, include_compatible_models=True)

    return products


@router.get("/search", response_model=List[ProductResponse])
async def search_products_endpoint(
    db: DbDep,
    q: str = Query(..., min_length=1),
    limit: int = Query(20, ge=1, le=100),
):
    """Search products by name, SKU, or description with Cyrillic-Latin equivalence."""
    records = await search_products(db, q, limit)

    # Transform products
    storage = Storage(db)
    products = await transform_products(records, storage, include_compatible_models=True)

    return products


@router.get("/{slug}", response_model=ProductResponse)
async def get_product_by_slug(slug: str, db: DbDep):
    """Get product by slug."""
    storage = Storage(db)
    record = await storage.get_product_by_slug(slug)

    if not record:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found",
        )

    # Get brand name
    brand = await storage.get_brand_by_id(record["brand_id"])
    brand_name = brand["name"] if brand else "Unknown"

    # Get compatible models
    compatible_records = await storage.get_compatible_models_by_product_id(record["id"])
    compatible_models = [
        CompatibleModel(
            id=cm["id"],
            productId=cm["product_id"],
            brandName=cm["brand_name"],
            modelName=cm["model_name"],
            years=cm["years"],
        )
        for cm in compatible_records
    ]

    return transform_product_record(record, brand_name, compatible_models)


@router.post("", response_model=ProductResponse, status_code=status.HTTP_201_CREATED)
async def create_product(product_data: ProductCreate, db: DbDep):
    """Create new product."""
    storage = Storage(db)

    try:
        # Convert Pydantic model to dict
        data = {
            "slug": product_data.slug,
            "smart_article": product_data.smart_article,
            "name": product_data.name,
            "brand_id": product_data.brand_id,
            "sku": product_data.sku,
            "description_short": product_data.description_short,
            "price_local_rub": product_data.price_local_rub,
            "price_international_rub": product_data.price_international_rub,
            "in_stock": product_data.in_stock,
            "quantity_available": product_data.quantity_available,
            "delivery_time_local": product_data.delivery_time_local,
            "delivery_time_international": product_data.delivery_time_international,
            "category_id": product_data.category_id,
            "vehicle_type_id": product_data.vehicle_type_id,
            "images": product_data.images,
            "deal_type": product_data.deal_type,
            "rating": product_data.rating,
        }

        record = await storage.create_product(data)

        # Get brand name
        brand = await storage.get_brand_by_id(record["brand_id"])
        brand_name = brand["name"] if brand else "Unknown"

        return transform_product_record(record, brand_name, [])

    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Failed to create product: {str(e)}",
        )


@router.patch("/{product_id}", response_model=ProductResponse)
async def update_product(product_id: int, product_data: ProductUpdate, db: DbDep):
    """Update product."""
    storage = Storage(db)

    # Build update data (exclude None values)
    update_data = {}
    if product_data.slug is not None:
        update_data["slug"] = product_data.slug
    if product_data.smart_article is not None:
        update_data["smart_article"] = product_data.smart_article
    if product_data.name is not None:
        update_data["name"] = product_data.name
    if product_data.brand_id is not None:
        update_data["brand_id"] = product_data.brand_id
    if product_data.sku is not None:
        update_data["sku"] = product_data.sku
    if product_data.description_short is not None:
        update_data["description_short"] = product_data.description_short
    if product_data.price_local_rub is not None:
        update_data["price_local_rub"] = product_data.price_local_rub
    if product_data.price_international_rub is not None:
        update_data["price_international_rub"] = product_data.price_international_rub
    if product_data.in_stock is not None:
        update_data["in_stock"] = product_data.in_stock
    if product_data.quantity_available is not None:
        update_data["quantity_available"] = product_data.quantity_available
    if product_data.delivery_time_local is not None:
        update_data["delivery_time_local"] = product_data.delivery_time_local
    if product_data.delivery_time_international is not None:
        update_data["delivery_time_international"] = product_data.delivery_time_international
    if product_data.category_id is not None:
        update_data["category_id"] = product_data.category_id
    if product_data.vehicle_type_id is not None:
        update_data["vehicle_type_id"] = product_data.vehicle_type_id
    if product_data.images is not None:
        update_data["images"] = product_data.images
    if product_data.deal_type is not None:
        update_data["deal_type"] = product_data.deal_type
    if product_data.rating is not None:
        update_data["rating"] = product_data.rating

    record = await storage.update_product(product_id, update_data)

    if not record:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found",
        )

    # Get brand name
    brand = await storage.get_brand_by_id(record["brand_id"])
    brand_name = brand["name"] if brand else "Unknown"

    # Get compatible models
    compatible_records = await storage.get_compatible_models_by_product_id(record["id"])
    compatible_models = [
        CompatibleModel(
            id=cm["id"],
            productId=cm["product_id"],
            brandName=cm["brand_name"],
            modelName=cm["model_name"],
            years=cm["years"],
        )
        for cm in compatible_records
    ]

    return transform_product_record(record, brand_name, compatible_models)


@router.delete("/{product_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_product(product_id: int, db: DbDep):
    """Delete product."""
    storage = Storage(db)
    success = await storage.delete_product(product_id)

    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found",
        )

    return None


# Compatible Models endpoints


@router.get("/{slug}/compatible-models", response_model=List[CompatibleModel])
async def get_compatible_models(slug: str, db: DbDep):
    """Get compatible models for product by slug."""
    storage = Storage(db)
    records = await storage.get_compatible_models_by_slug(slug)

    return [
        CompatibleModel(
            id=r["id"],
            productId=r["product_id"],
            brandName=r["brand_name"],
            modelName=r["model_name"],
            years=r["years"],
        )
        for r in records
    ]


@router.post(
    "/{product_id}/compatible-models",
    response_model=CompatibleModel,
    status_code=status.HTTP_201_CREATED,
)
async def add_compatible_model(
    product_id: int, model_data: CompatibleModelCreate, db: DbDep
):
    """Add compatible model to product."""
    storage = Storage(db)

    # Check if product exists
    product = await storage.get_product_by_id(product_id)
    if not product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found",
        )

    try:
        record = await storage.create_compatible_model(
            product_id=product_id,
            brand_name=model_data.brand_name,
            model_name=model_data.model_name,
            years=model_data.years,
        )

        return CompatibleModel(
            id=record["id"],
            productId=record["product_id"],
            brandName=record["brand_name"],
            modelName=record["model_name"],
            years=record["years"],
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Failed to add compatible model: {str(e)}",
        )
