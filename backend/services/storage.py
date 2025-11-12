"""Database storage layer with all SQL queries."""
from typing import List, Optional, Dict, Any
from decimal import Decimal
import asyncpg
from database import Database


class Storage:
    """Database storage operations using asyncpg."""

    def __init__(self, db: Database):
        self.db = db

    # ============== Brands ==============

    async def get_brands(self) -> List[asyncpg.Record]:
        """Get all brands ordered by name."""
        query = """
        SELECT id, name, slug, logo_url, product_count
        FROM brands
        ORDER BY name ASC
        """
        return await self.db.fetch_all(query)

    async def get_brand_by_slug(self, slug: str) -> Optional[asyncpg.Record]:
        """Get brand by slug."""
        query = """
        SELECT id, name, slug, logo_url, product_count
        FROM brands
        WHERE slug = $1
        """
        return await self.db.fetch_one(query, slug)

    async def get_brand_by_id(self, brand_id: int) -> Optional[asyncpg.Record]:
        """Get brand by ID."""
        query = """
        SELECT id, name, slug, logo_url, product_count
        FROM brands
        WHERE id = $1
        """
        return await self.db.fetch_one(query, brand_id)

    async def create_brand(
        self, name: str, slug: str, logo_url: Optional[str] = None
    ) -> asyncpg.Record:
        """Create new brand."""
        query = """
        INSERT INTO brands (name, slug, logo_url, product_count)
        VALUES ($1, $2, $3, 0)
        RETURNING id, name, slug, logo_url, product_count
        """
        return await self.db.fetch_one(query, name, slug, logo_url)

    async def update_brand(
        self, brand_id: int, data: Dict[str, Any]
    ) -> Optional[asyncpg.Record]:
        """Update brand."""
        # Build dynamic update query
        fields = []
        values = []
        param_count = 1

        for key, value in data.items():
            fields.append(f"{key} = ${param_count}")
            values.append(value)
            param_count += 1

        if not fields:
            return await self.get_brand_by_id(brand_id)

        values.append(brand_id)
        query = f"""
        UPDATE brands
        SET {', '.join(fields)}
        WHERE id = ${param_count}
        RETURNING id, name, slug, logo_url, product_count
        """
        return await self.db.fetch_one(query, *values)

    async def delete_brand(self, brand_id: int) -> bool:
        """Delete brand."""
        query = "DELETE FROM brands WHERE id = $1"
        result = await self.db.execute(query, brand_id)
        return result == "DELETE 1"

    async def get_brand_by_name(self, name: str) -> Optional[asyncpg.Record]:
        """Get brand by exact name."""
        query = "SELECT id, name, slug, logo_url, product_count FROM brands WHERE name = $1"
        return await self.db.fetch_one(query, name)

    # ============== Categories ==============

    async def get_categories(self) -> List[asyncpg.Record]:
        """Get all categories ordered by name."""
        query = "SELECT id, name, slug FROM categories ORDER BY name ASC"
        return await self.db.fetch_all(query)

    async def get_category_by_id(self, category_id: int) -> Optional[asyncpg.Record]:
        """Get category by ID."""
        query = "SELECT id, name, slug FROM categories WHERE id = $1"
        return await self.db.fetch_one(query, category_id)

    async def create_category(self, name: str, slug: str) -> asyncpg.Record:
        """Create new category."""
        query = """
        INSERT INTO categories (name, slug)
        VALUES ($1, $2)
        RETURNING id, name, slug
        """
        return await self.db.fetch_one(query, name, slug)

    async def update_category(
        self, category_id: int, data: Dict[str, Any]
    ) -> Optional[asyncpg.Record]:
        """Update category."""
        fields = []
        values = []
        param_count = 1

        for key, value in data.items():
            fields.append(f"{key} = ${param_count}")
            values.append(value)
            param_count += 1

        if not fields:
            return await self.get_category_by_id(category_id)

        values.append(category_id)
        query = f"""
        UPDATE categories
        SET {', '.join(fields)}
        WHERE id = ${param_count}
        RETURNING id, name, slug
        """
        return await self.db.fetch_one(query, *values)

    async def delete_category(self, category_id: int) -> bool:
        """Delete category."""
        query = "DELETE FROM categories WHERE id = $1"
        result = await self.db.execute(query, category_id)
        return result == "DELETE 1"

    async def get_category_by_name(self, name: str) -> Optional[asyncpg.Record]:
        """Get category by exact name."""
        query = "SELECT id, name, slug FROM categories WHERE name = $1"
        return await self.db.fetch_one(query, name)

    # ============== Vehicle Types ==============

    async def get_vehicle_types(self) -> List[asyncpg.Record]:
        """Get all vehicle types ordered by name."""
        query = "SELECT id, name, slug FROM vehicle_types ORDER BY name ASC"
        return await self.db.fetch_all(query)

    async def get_vehicle_type_by_id(self, type_id: int) -> Optional[asyncpg.Record]:
        """Get vehicle type by ID."""
        query = "SELECT id, name, slug FROM vehicle_types WHERE id = $1"
        return await self.db.fetch_one(query, type_id)

    async def create_vehicle_type(self, name: str, slug: str) -> asyncpg.Record:
        """Create new vehicle type."""
        query = """
        INSERT INTO vehicle_types (name, slug)
        VALUES ($1, $2)
        RETURNING id, name, slug
        """
        return await self.db.fetch_one(query, name, slug)

    async def update_vehicle_type(
        self, type_id: int, data: Dict[str, Any]
    ) -> Optional[asyncpg.Record]:
        """Update vehicle type."""
        fields = []
        values = []
        param_count = 1

        for key, value in data.items():
            fields.append(f"{key} = ${param_count}")
            values.append(value)
            param_count += 1

        if not fields:
            return await self.get_vehicle_type_by_id(type_id)

        values.append(type_id)
        query = f"""
        UPDATE vehicle_types
        SET {', '.join(fields)}
        WHERE id = ${param_count}
        RETURNING id, name, slug
        """
        return await self.db.fetch_one(query, *values)

    async def delete_vehicle_type(self, type_id: int) -> bool:
        """Delete vehicle type."""
        query = "DELETE FROM vehicle_types WHERE id = $1"
        result = await self.db.execute(query, type_id)
        return result == "DELETE 1"

    async def get_vehicle_type_by_name(self, name: str) -> Optional[asyncpg.Record]:
        """Get vehicle type by exact name."""
        query = "SELECT id, name, slug FROM vehicle_types WHERE name = $1"
        return await self.db.fetch_one(query, name)

    # ============== Products ==============

    async def get_products(
        self,
        brand_id: Optional[int] = None,
        category_id: Optional[int] = None,
        vehicle_type_id: Optional[int] = None,
        min_price: Optional[float] = None,
        max_price: Optional[float] = None,
        in_stock: Optional[bool] = None,
        limit: int = 20,
        offset: int = 0,
    ) -> Dict[str, Any]:
        """Get products with filters and pagination."""
        # Build WHERE conditions
        conditions = []
        values = []
        param_count = 1

        if brand_id is not None:
            conditions.append(f"brand_id = ${param_count}")
            values.append(brand_id)
            param_count += 1

        if category_id is not None:
            conditions.append(f"category_id = ${param_count}")
            values.append(category_id)
            param_count += 1

        if vehicle_type_id is not None:
            conditions.append(f"vehicle_type_id = ${param_count}")
            values.append(vehicle_type_id)
            param_count += 1

        if min_price is not None:
            conditions.append(f"price_local_rub >= ${param_count}")
            values.append(Decimal(str(min_price)))
            param_count += 1

        if max_price is not None:
            conditions.append(f"price_local_rub <= ${param_count}")
            values.append(Decimal(str(max_price)))
            param_count += 1

        if in_stock is not None:
            conditions.append(f"in_stock = ${param_count}")
            values.append(in_stock)
            param_count += 1

        where_clause = f"WHERE {' AND '.join(conditions)}" if conditions else ""

        # Get total count
        count_query = f"SELECT COUNT(*) FROM products {where_clause}"
        total = await self.db.fetch_val(count_query, *values)

        # Get products with pagination
        values.extend([limit, offset])
        products_query = f"""
        SELECT id, slug, smart_article, name, brand_id, sku,
               description_short, price_local_rub, price_international_rub,
               in_stock, quantity_available, delivery_time_local,
               delivery_time_international, category_id, vehicle_type_id,
               images, deal_type, rating, created_at
        FROM products
        {where_clause}
        ORDER BY created_at DESC
        LIMIT ${param_count} OFFSET ${param_count + 1}
        """
        products = await self.db.fetch_all(products_query, *values)

        return {"products": products, "total": total}

    async def get_featured_products(self, limit: int = 8) -> List[asyncpg.Record]:
        """Get featured products (in stock, ordered by created_at)."""
        query = """
        SELECT id, slug, smart_article, name, brand_id, sku,
               description_short, price_local_rub, price_international_rub,
               in_stock, quantity_available, delivery_time_local,
               delivery_time_international, category_id, vehicle_type_id,
               images, deal_type, rating, created_at
        FROM products
        WHERE in_stock = true
        ORDER BY created_at DESC
        LIMIT $1
        """
        return await self.db.fetch_all(query, limit)

    async def get_product_by_slug(self, slug: str) -> Optional[asyncpg.Record]:
        """Get product by slug."""
        query = """
        SELECT id, slug, smart_article, name, brand_id, sku,
               description_short, price_local_rub, price_international_rub,
               in_stock, quantity_available, delivery_time_local,
               delivery_time_international, category_id, vehicle_type_id,
               images, deal_type, rating, created_at
        FROM products
        WHERE slug = $1
        """
        return await self.db.fetch_one(query, slug)

    async def get_product_by_id(self, product_id: int) -> Optional[asyncpg.Record]:
        """Get product by ID."""
        query = """
        SELECT id, slug, smart_article, name, brand_id, sku,
               description_short, price_local_rub, price_international_rub,
               in_stock, quantity_available, delivery_time_local,
               delivery_time_international, category_id, vehicle_type_id,
               images, deal_type, rating, created_at
        FROM products
        WHERE id = $1
        """
        return await self.db.fetch_one(query, product_id)

    async def get_product_by_smart_article(
        self, smart_article: str
    ) -> Optional[asyncpg.Record]:
        """Get product by smart_article."""
        query = """
        SELECT id, slug, smart_article, name, brand_id, sku,
               description_short, price_local_rub, price_international_rub,
               in_stock, quantity_available, delivery_time_local,
               delivery_time_international, category_id, vehicle_type_id,
               images, deal_type, rating, created_at
        FROM products
        WHERE smart_article = $1
        """
        return await self.db.fetch_one(query, smart_article)

    async def create_product(self, data: Dict[str, Any]) -> asyncpg.Record:
        """Create new product."""
        query = """
        INSERT INTO products (
            slug, smart_article, name, brand_id, sku, description_short,
            price_local_rub, price_international_rub, in_stock, quantity_available,
            delivery_time_local, delivery_time_international, category_id,
            vehicle_type_id, images, deal_type, rating
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17)
        RETURNING id, slug, smart_article, name, brand_id, sku,
                  description_short, price_local_rub, price_international_rub,
                  in_stock, quantity_available, delivery_time_local,
                  delivery_time_international, category_id, vehicle_type_id,
                  images, deal_type, rating, created_at
        """
        return await self.db.fetch_one(
            query,
            data.get("slug"),
            data.get("smart_article"),
            data.get("name"),
            data.get("brand_id"),
            data.get("sku", []),
            data.get("description_short"),
            data.get("price_local_rub"),
            data.get("price_international_rub"),
            data.get("in_stock", False),
            data.get("quantity_available", 0),
            data.get("delivery_time_local"),
            data.get("delivery_time_international"),
            data.get("category_id"),
            data.get("vehicle_type_id"),
            data.get("images", []),
            data.get("deal_type"),
            data.get("rating"),
        )

    async def update_product(
        self, product_id: int, data: Dict[str, Any]
    ) -> Optional[asyncpg.Record]:
        """Update product."""
        fields = []
        values = []
        param_count = 1

        for key, value in data.items():
            fields.append(f"{key} = ${param_count}")
            values.append(value)
            param_count += 1

        if not fields:
            return await self.get_product_by_id(product_id)

        values.append(product_id)
        query = f"""
        UPDATE products
        SET {', '.join(fields)}
        WHERE id = ${param_count}
        RETURNING id, slug, smart_article, name, brand_id, sku,
                  description_short, price_local_rub, price_international_rub,
                  in_stock, quantity_available, delivery_time_local,
                  delivery_time_international, category_id, vehicle_type_id,
                  images, deal_type, rating, created_at
        """
        return await self.db.fetch_one(query, *values)

    async def delete_product(self, product_id: int) -> bool:
        """Delete product."""
        query = "DELETE FROM products WHERE id = $1"
        result = await self.db.execute(query, product_id)
        return result == "DELETE 1"

    # ============== Compatible Models ==============

    async def get_compatible_models_by_slug(
        self, slug: str
    ) -> List[asyncpg.Record]:
        """Get compatible models for product by slug."""
        query = """
        SELECT cm.id, cm.product_id, cm.brand_name, cm.model_name, cm.years
        FROM compatible_models cm
        JOIN products p ON cm.product_id = p.id
        WHERE p.slug = $1
        """
        return await self.db.fetch_all(query, slug)

    async def get_compatible_models_by_product_id(
        self, product_id: int
    ) -> List[asyncpg.Record]:
        """Get compatible models for product by ID."""
        query = """
        SELECT id, product_id, brand_name, model_name, years
        FROM compatible_models
        WHERE product_id = $1
        """
        return await self.db.fetch_all(query, product_id)

    async def get_compatible_models_by_product_ids(
        self, product_ids: List[int]
    ) -> List[asyncpg.Record]:
        """Get compatible models for multiple products."""
        if not product_ids:
            return []

        query = """
        SELECT id, product_id, brand_name, model_name, years
        FROM compatible_models
        WHERE product_id = ANY($1::int[])
        """
        return await self.db.fetch_all(query, product_ids)

    async def create_compatible_model(
        self, product_id: int, brand_name: str, model_name: str, years: str
    ) -> asyncpg.Record:
        """Create compatible model."""
        query = """
        INSERT INTO compatible_models (product_id, brand_name, model_name, years)
        VALUES ($1, $2, $3, $4)
        RETURNING id, product_id, brand_name, model_name, years
        """
        return await self.db.fetch_one(query, product_id, brand_name, model_name, years)

    # ============== Cart ==============

    async def get_cart_items(self, session_id: str) -> List[asyncpg.Record]:
        """Get cart items with product details."""
        query = """
        SELECT
            ci.id, ci.session_id, ci.product_id, ci.quantity,
            ci.is_international_order, ci.added_at,
            p.id as product__id, p.slug as product__slug,
            p.smart_article as product__smart_article, p.name as product__name,
            p.brand_id as product__brand_id, p.sku as product__sku,
            p.description_short as product__description_short,
            p.price_local_rub as product__price_local_rub,
            p.price_international_rub as product__price_international_rub,
            p.in_stock as product__in_stock,
            p.quantity_available as product__quantity_available,
            p.delivery_time_local as product__delivery_time_local,
            p.delivery_time_international as product__delivery_time_international,
            p.category_id as product__category_id,
            p.vehicle_type_id as product__vehicle_type_id,
            p.images as product__images, p.deal_type as product__deal_type,
            p.rating as product__rating, p.created_at as product__created_at,
            b.name as product__brand_name
        FROM cart_items ci
        JOIN products p ON ci.product_id = p.id
        JOIN brands b ON p.brand_id = b.id
        WHERE ci.session_id = $1
        ORDER BY ci.added_at DESC
        """
        return await self.db.fetch_all(query, session_id)

    async def get_cart_item(
        self, session_id: str, product_id: int
    ) -> Optional[asyncpg.Record]:
        """Get specific cart item."""
        query = """
        SELECT id, session_id, product_id, quantity, is_international_order, added_at
        FROM cart_items
        WHERE session_id = $1 AND product_id = $2
        """
        return await self.db.fetch_one(query, session_id, product_id)

    async def get_cart_item_by_id(self, item_id: int) -> Optional[asyncpg.Record]:
        """Get cart item by ID."""
        query = """
        SELECT id, session_id, product_id, quantity, is_international_order, added_at
        FROM cart_items
        WHERE id = $1
        """
        return await self.db.fetch_one(query, item_id)

    async def add_cart_item(
        self, session_id: str, product_id: int, quantity: int, is_international: bool
    ) -> asyncpg.Record:
        """Add item to cart."""
        query = """
        INSERT INTO cart_items (session_id, product_id, quantity, is_international_order)
        VALUES ($1, $2, $3, $4)
        RETURNING id, session_id, product_id, quantity, is_international_order, added_at
        """
        return await self.db.fetch_one(
            query, session_id, product_id, quantity, is_international
        )

    async def update_cart_item_quantity(
        self, item_id: int, quantity: int
    ) -> Optional[asyncpg.Record]:
        """Update cart item quantity."""
        query = """
        UPDATE cart_items
        SET quantity = $1
        WHERE id = $2
        RETURNING id, session_id, product_id, quantity, is_international_order, added_at
        """
        return await self.db.fetch_one(query, quantity, item_id)

    async def delete_cart_item(self, item_id: int) -> bool:
        """Delete cart item."""
        query = "DELETE FROM cart_items WHERE id = $1"
        result = await self.db.execute(query, item_id)
        return result == "DELETE 1"

    async def clear_cart(self, session_id: str) -> bool:
        """Clear all items from cart."""
        query = "DELETE FROM cart_items WHERE session_id = $1"
        await self.db.execute(query, session_id)
        return True

    # ============== Site Settings ==============

    async def get_all_settings(self) -> List[asyncpg.Record]:
        """Get all site settings."""
        query = """
        SELECT key, value, description, updated_at
        FROM site_settings
        ORDER BY key ASC
        """
        return await self.db.fetch_all(query)

    async def get_setting(self, key: str) -> Optional[asyncpg.Record]:
        """Get specific setting."""
        query = """
        SELECT key, value, description, updated_at
        FROM site_settings
        WHERE key = $1
        """
        return await self.db.fetch_one(query, key)

    async def upsert_setting(
        self, key: str, value: str, description: Optional[str] = None
    ) -> asyncpg.Record:
        """Create or update setting."""
        query = """
        INSERT INTO site_settings (key, value, description, updated_at)
        VALUES ($1, $2, $3, CURRENT_TIMESTAMP)
        ON CONFLICT (key) DO UPDATE
        SET value = EXCLUDED.value,
            description = EXCLUDED.description,
            updated_at = CURRENT_TIMESTAMP
        RETURNING key, value, description, updated_at
        """
        return await self.db.fetch_one(query, key, value, description)

    async def delete_setting(self, key: str) -> bool:
        """Delete setting."""
        query = "DELETE FROM site_settings WHERE key = $1"
        result = await self.db.execute(query, key)
        return result == "DELETE 1"


async def get_storage(db: Database) -> Storage:
    """FastAPI dependency for storage."""
    return Storage(db)
