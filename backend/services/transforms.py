"""Data transformation helpers for API responses."""
from typing import List, Dict, Any, Optional
from decimal import Decimal
import asyncpg
from models import ProductResponse, CompatibleModel
from services.storage import Storage


def record_to_dict(record: asyncpg.Record) -> Dict[str, Any]:
    """Convert asyncpg Record to dictionary."""
    return dict(record) if record else {}


def transform_decimal_to_float(value: Optional[Decimal]) -> Optional[float]:
    """Convert Decimal to float for JSON serialization."""
    return float(value) if value is not None else None


def transform_product_record(
    product: asyncpg.Record,
    brand_name: str,
    compatible_models: List[CompatibleModel] = None,
) -> ProductResponse:
    """
    Transform product database record to API response format.

    Transformations:
    - Convert Decimal prices to float
    - Convert IDs to strings
    - Add brand name
    - Optionally add compatible models
    """
    data = record_to_dict(product)

    return ProductResponse(
        id=str(data["id"]),
        slug=data["slug"],
        smartArticle=data.get("smart_article"),
        name=data["name"],
        brandId=str(data["brand_id"]),
        brand=brand_name,
        sku=data.get("sku", []),
        descriptionShort=data.get("description_short"),
        priceLocalRub=transform_decimal_to_float(data["price_local_rub"]),
        priceInternationalRub=transform_decimal_to_float(data["price_international_rub"]),
        inStock=data["in_stock"],
        quantityAvailable=data["quantity_available"],
        deliveryTimeLocal=data.get("delivery_time_local"),
        deliveryTimeInternational=data.get("delivery_time_international"),
        categoryId=str(data["category_id"]) if data.get("category_id") else None,
        vehicleTypeId=str(data["vehicle_type_id"]) if data.get("vehicle_type_id") else None,
        images=data.get("images", []),
        dealType=data.get("deal_type"),
        rating=transform_decimal_to_float(data.get("rating")),
        createdAt=data["created_at"],
        compatibleModels=compatible_models or [],
    )


async def transform_products(
    products: List[asyncpg.Record],
    storage: Storage,
    include_compatible_models: bool = True,
) -> List[ProductResponse]:
    """
    Transform multiple product records with brand names and compatible models.

    Steps:
    1. Extract unique brand IDs
    2. Fetch brand names in batch
    3. If requested, fetch compatible models for all products
    4. Transform each product with its brand name and models
    """
    if not products:
        return []

    # Get unique brand IDs
    brand_ids = list(set(p["brand_id"] for p in products))

    # Fetch brands
    brands_map: Dict[int, str] = {}
    for brand_id in brand_ids:
        brand = await storage.get_brand_by_id(brand_id)
        if brand:
            brands_map[brand_id] = brand["name"]

    # Fetch compatible models if requested
    compatible_models_map: Dict[int, List[CompatibleModel]] = {}
    if include_compatible_models:
        product_ids = [p["id"] for p in products]
        compatible_records = await storage.get_compatible_models_by_product_ids(product_ids)

        # Group by product_id
        for record in compatible_records:
            product_id = record["product_id"]
            if product_id not in compatible_models_map:
                compatible_models_map[product_id] = []

            compatible_models_map[product_id].append(
                CompatibleModel(
                    id=record["id"],
                    productId=record["product_id"],
                    brandName=record["brand_name"],
                    modelName=record["model_name"],
                    years=record["years"],
                )
            )

    # Transform products
    result = []
    for product in products:
        brand_name = brands_map.get(product["brand_id"], "Unknown")
        models = compatible_models_map.get(product["id"], [])
        transformed = transform_product_record(product, brand_name, models)
        result.append(transformed)

    return result


def transform_cart_item_record(record: asyncpg.Record) -> Dict[str, Any]:
    """
    Transform cart item record with nested product.

    The record contains flattened product fields with 'product__' prefix.
    """
    # Extract cart item fields
    cart_item = {
        "id": record["id"],
        "sessionId": record["session_id"],
        "productId": record["product_id"],
        "quantity": record["quantity"],
        "isInternationalOrder": record["is_international_order"],
        "addedAt": record["added_at"],
    }

    # Extract product fields (prefixed with 'product__')
    product = {
        "id": str(record["product__id"]),
        "slug": record["product__slug"],
        "smartArticle": record.get("product__smart_article"),
        "name": record["product__name"],
        "brandId": str(record["product__brand_id"]),
        "brand": record["product__brand_name"],
        "sku": record.get("product__sku", []),
        "descriptionShort": record.get("product__description_short"),
        "priceLocalRub": transform_decimal_to_float(record["product__price_local_rub"]),
        "priceInternationalRub": transform_decimal_to_float(
            record["product__price_international_rub"]
        ),
        "inStock": record["product__in_stock"],
        "quantityAvailable": record["product__quantity_available"],
        "deliveryTimeLocal": record.get("product__delivery_time_local"),
        "deliveryTimeInternational": record.get("product__delivery_time_international"),
        "categoryId": (
            str(record["product__category_id"])
            if record.get("product__category_id")
            else None
        ),
        "vehicleTypeId": (
            str(record["product__vehicle_type_id"])
            if record.get("product__vehicle_type_id")
            else None
        ),
        "images": record.get("product__images", []),
        "dealType": record.get("product__deal_type"),
        "rating": transform_decimal_to_float(record.get("product__rating")),
        "createdAt": record["product__created_at"],
        "compatibleModels": [],  # Not included in cart items
    }

    cart_item["product"] = product
    return cart_item
