"""Search utilities with Cyrillic-Latin character equivalence."""
import re
from typing import List
import asyncpg
from database import Database


# Character equivalence mapping (Cyrillic ↔ Latin)
CHAR_EQUIVALENCE = {
    # Cyrillic → Latin
    'а': 'a', 'А': 'A',
    'в': 'b', 'В': 'B',
    'е': 'e', 'Е': 'E',
    'к': 'k', 'К': 'K',
    'м': 'm', 'М': 'M',
    'н': 'h', 'Н': 'H',
    'о': 'o', 'О': 'O',
    'р': 'p', 'Р': 'P',
    'с': 'c', 'С': 'C',
    'т': 't', 'Т': 'T',
    'у': 'y', 'У': 'Y',
    'х': 'x', 'Х': 'X',
    # Latin → Cyrillic (reverse mapping)
    'a': 'а', 'A': 'А',
    'b': 'в', 'B': 'В',
    'e': 'е', 'E': 'Е',
    'k': 'к', 'K': 'К',
    'm': 'м', 'M': 'М',
    'h': 'н', 'H': 'Н',
    'o': 'о', 'O': 'О',
    'p': 'р', 'P': 'Р',
    'c': 'с', 'C': 'С',
    't': 'т', 'T': 'Т',
    'y': 'у', 'Y': 'У',
    'x': 'х', 'X': 'Х',
}


def normalize_for_search(text: str) -> str:
    """
    Normalize text for search by:
    - Converting to lowercase
    - Removing separators (-, _, spaces)
    - Trimming whitespace
    """
    text = text.lower()
    text = text.replace('-', '').replace('_', '').replace(' ', '')
    return text.strip()


def build_search_pattern(query: str) -> str:
    """
    Build regex pattern with character equivalence.

    Example: "abc" → "[аa][бb][сc]"
    """
    normalized = normalize_for_search(query)
    pattern_parts = []

    for char in normalized:
        if char in CHAR_EQUIVALENCE:
            # Get Cyrillic-Latin pair
            equiv_char = CHAR_EQUIVALENCE[char]
            # Create character class with both variants
            # Sort to ensure consistent pattern
            chars = sorted([char, equiv_char])
            pattern_parts.append(f"[{chars[0]}{chars[1]}]")
        else:
            # Regular character, escape for regex
            escaped = re.escape(char)
            pattern_parts.append(escaped)

    return ''.join(pattern_parts)


async def search_products(
    db: Database, query: str, limit: int = 20
) -> List[asyncpg.Record]:
    """
    Search products by name, SKU, or description with Cyrillic-Latin equivalence.

    Search logic:
    1. Normalize search query (remove separators)
    2. Build regex pattern with character equivalence
    3. Search in product name, SKU array, and description
    4. Use PostgreSQL regex operator (~)
    """
    if not query or len(query.strip()) == 0:
        return []

    # Build search pattern
    pattern = build_search_pattern(query)

    # Build SQL query
    # Remove separators from fields before matching
    sql_query = """
    SELECT id, slug, smart_article, name, brand_id, sku,
           description_short, price_local_rub, price_international_rub,
           in_stock, quantity_available, delivery_time_local,
           delivery_time_international, category_id, vehicle_type_id,
           images, deal_type, rating, created_at
    FROM products
    WHERE
        -- Search in product name (normalized)
        REPLACE(REPLACE(REPLACE(LOWER(name), '-', ''), '_', ''), ' ', '') ~ $1
        OR
        -- Search in SKU array (unnest and normalize each SKU)
        EXISTS (
            SELECT 1
            FROM unnest(sku) AS sku_item
            WHERE REPLACE(REPLACE(REPLACE(LOWER(sku_item), '-', ''), '_', ''), ' ', '') ~ $1
        )
        OR
        -- Search in description (normalized)
        (
            description_short IS NOT NULL
            AND REPLACE(REPLACE(REPLACE(LOWER(description_short), '-', ''), '_', ''), ' ', '') ~ $1
        )
    ORDER BY created_at DESC
    LIMIT $2
    """

    results = await db.fetch_all(sql_query, pattern, limit)
    return results
