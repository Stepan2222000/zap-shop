"""External database synchronization service."""
import asyncpg
import re
import logging
from typing import List, Dict, Any, Optional
from urllib.parse import quote_plus
from services.storage import Storage

logger = logging.getLogger(__name__)


def parse_array_field(value: Optional[str]) -> List[str]:
    """
    Parse comma-separated string into list.

    Example: "Item 1, Item 2, Item 3" → ["Item 1", "Item 2", "Item 3"]
    """
    if not value or not isinstance(value, str):
        return []

    items = [item.strip() for item in value.split(',')]
    return [item for item in items if item]  # Filter empty strings


def generate_slug(text: str) -> str:
    """
    Generate URL-friendly slug from text.

    Steps:
    1. Convert to lowercase
    2. Replace non-alphanumeric with empty string (except spaces)
    3. Replace spaces with hyphens
    4. Remove duplicate hyphens
    """
    slug = text.lower()
    # Keep only alphanumeric, spaces, and hyphens
    slug = re.sub(r'[^a-zа-я0-9\s-]', '', slug)
    # Replace spaces with hyphens
    slug = re.sub(r'\s+', '-', slug)
    # Remove duplicate hyphens
    slug = re.sub(r'-+', '-', slug)
    # Trim hyphens from edges
    slug = slug.strip('-')
    return slug


async def fetch_external_smart_products(
    host: str, port: str, database: str, user: str, password: str
) -> List[Dict[str, Any]]:
    """
    Fetch products from external 'smart' table.

    Russian column names:
    - smart: unique identifier
    - наименование: product name
    - бренд: brand(s), comma-separated
    - артикул: SKU(s), comma-separated
    - тип_транспорта: vehicle type
    - область_применения: category/application area
    """
    # Build connection string with proper escaping
    conn_string = f"postgresql://{quote_plus(user)}:{quote_plus(password)}@{host}:{port}/{database}"

    # Connect to external database with timeout
    conn = await asyncpg.connect(conn_string, timeout=10)

    try:
        # Fetch all smart products
        query = """
        SELECT
            smart,
            наименование,
            бренд,
            артикул,
            тип_транспорта,
            область_применения,
            вес,
            объем
        FROM smart
        """
        records = await conn.fetch(query)

        # Convert to list of dicts
        products = []
        for record in records:
            products.append({
                "smart": record["smart"],
                "name": record["наименование"],
                "brands": record["бренд"],
                "skus": record["артикул"],
                "vehicle_type": record["тип_транспорта"],
                "category": record["область_применения"],
                "weight": record.get("вес"),
                "volume": record.get("объем"),
            })

        return products

    finally:
        await conn.close()


async def sync_external_products(
    storage: Storage,
    host: str,
    port: str,
    database: str,
    user: str,
    password: str,
) -> Dict[str, int]:
    """
    Synchronize products from external database.

    Steps:
    1. Fetch all smart products from external DB
    2. For each product:
       - Parse brand names, use first as primary
       - Create brand if not exists
       - Parse SKUs
       - Find/create vehicle type and category
       - Generate product slug
       - Check if product exists by smart_article
       - Update existing or create new

    Returns:
        Dictionary with sync statistics
    """
    # Fetch external products
    external_products = await fetch_external_smart_products(
        host, port, database, user, password
    )

    stats = {
        "brands_created": 0,
        "categories_created": 0,
        "vehicle_types_created": 0,
        "products_created": 0,
        "products_updated": 0,
        "products_skipped": 0,
        "total_smart_products": len(external_products),
    }

    for ext_product in external_products:
        try:
            # Parse brands (comma-separated)
            brand_names = parse_array_field(ext_product["brands"])
            if not brand_names:
                stats["products_skipped"] += 1
                continue

            # Use first brand as primary
            primary_brand_name = brand_names[0]

            # Find or create brand
            brand = await storage.get_brand_by_name(primary_brand_name)
            if not brand:
                brand_slug = generate_slug(primary_brand_name)
                brand = await storage.create_brand(
                    name=primary_brand_name,
                    slug=brand_slug,
                    logo_url=None,
                )
                stats["brands_created"] += 1

            brand_id = brand["id"]

            # Parse SKUs
            skus = parse_array_field(ext_product["skus"])

            # Handle vehicle type
            vehicle_type_id = None
            if ext_product["vehicle_type"]:
                vehicle_type = await storage.get_vehicle_type_by_name(
                    ext_product["vehicle_type"]
                )
                if not vehicle_type:
                    vt_slug = generate_slug(ext_product["vehicle_type"])
                    vehicle_type = await storage.create_vehicle_type(
                        name=ext_product["vehicle_type"],
                        slug=vt_slug,
                    )
                    stats["vehicle_types_created"] += 1
                vehicle_type_id = vehicle_type["id"]

            # Handle category
            category_id = None
            if ext_product["category"]:
                category = await storage.get_category_by_name(ext_product["category"])
                if not category:
                    cat_slug = generate_slug(ext_product["category"])
                    category = await storage.create_category(
                        name=ext_product["category"],
                        slug=cat_slug,
                    )
                    stats["categories_created"] += 1
                category_id = category["id"]

            # Generate product slug
            name_slug = generate_slug(ext_product["name"])
            product_slug = f"{name_slug}-{ext_product['smart']}"

            # Check if product exists by smart_article
            existing_product = await storage.get_product_by_smart_article(
                ext_product["smart"]
            )

            product_data = {
                "slug": product_slug,
                "smart_article": ext_product["smart"],
                "name": ext_product["name"],
                "brand_id": brand_id,
                "sku": skus,
                "description_short": None,
                "price_local_rub": 0,  # Default price
                "price_international_rub": 0,  # Default price
                "in_stock": False,
                "quantity_available": 0,
                "delivery_time_local": None,
                "delivery_time_international": None,
                "category_id": category_id,
                "vehicle_type_id": vehicle_type_id,
                "images": [],
                "deal_type": None,
                "rating": None,
            }

            if existing_product:
                # Update existing product
                await storage.update_product(existing_product["id"], product_data)
                stats["products_updated"] += 1
            else:
                # Create new product
                await storage.create_product(product_data)
                stats["products_created"] += 1

        except Exception as e:
            logger.error(f"Error syncing product {ext_product.get('smart', 'unknown')}: {e}")
            stats["products_skipped"] += 1
            continue

    return stats


async def test_external_connection(
    host: str, port: str, database: str, user: str, password: str
) -> Dict[str, Any]:
    """
    Test connection to external database.

    Returns:
        Dictionary with success status and message
    """
    try:
        # Build connection string with proper escaping
        conn_string = f"postgresql://{quote_plus(user)}:{quote_plus(password)}@{host}:{port}/{database}"
        # Connect with timeout
        conn = await asyncpg.connect(conn_string, timeout=10)

        # Test query
        result = await conn.fetchval("SELECT COUNT(*) FROM smart")

        await conn.close()

        return {
            "success": True,
            "message": f"Successfully connected to external database. Found {result} products in 'smart' table.",
        }

    except Exception as e:
        return {
            "success": False,
            "message": f"Failed to connect: {str(e)}",
        }
