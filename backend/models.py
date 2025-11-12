"""Pydantic models for request/response validation."""
from typing import Optional, List, Literal
from pydantic import BaseModel, Field, field_validator
from datetime import datetime
from decimal import Decimal


# ============== Brand Models ==============

class BrandBase(BaseModel):
    """Base brand model."""
    name: str
    slug: str
    logo_url: Optional[str] = Field(None, alias="logoUrl")

    class Config:
        populate_by_name = True


class BrandCreate(BrandBase):
    """Brand creation request."""
    pass


class BrandUpdate(BaseModel):
    """Brand update request (all fields optional)."""
    name: Optional[str] = None
    slug: Optional[str] = None
    logo_url: Optional[str] = Field(None, alias="logoUrl")

    class Config:
        populate_by_name = True


class Brand(BrandBase):
    """Brand response."""
    id: int
    product_count: int = Field(alias="productCount")

    class Config:
        populate_by_name = True
        from_attributes = True


# ============== Category Models ==============

class CategoryBase(BaseModel):
    """Base category model."""
    name: str
    slug: str


class CategoryCreate(CategoryBase):
    """Category creation request."""
    pass


class CategoryUpdate(BaseModel):
    """Category update request (all fields optional)."""
    name: Optional[str] = None
    slug: Optional[str] = None


class Category(CategoryBase):
    """Category response."""
    id: int

    class Config:
        from_attributes = True


# ============== Vehicle Type Models ==============

class VehicleTypeBase(BaseModel):
    """Base vehicle type model."""
    name: str
    slug: str


class VehicleTypeCreate(VehicleTypeBase):
    """Vehicle type creation request."""
    pass


class VehicleTypeUpdate(BaseModel):
    """Vehicle type update request (all fields optional)."""
    name: Optional[str] = None
    slug: Optional[str] = None


class VehicleType(VehicleTypeBase):
    """Vehicle type response."""
    id: int

    class Config:
        from_attributes = True


# ============== Compatible Model Models ==============

class CompatibleModelBase(BaseModel):
    """Base compatible model."""
    brand_name: str = Field(alias="brandName")
    model_name: str = Field(alias="modelName")
    years: str

    class Config:
        populate_by_name = True


class CompatibleModelCreate(CompatibleModelBase):
    """Compatible model creation request."""
    pass


class CompatibleModel(CompatibleModelBase):
    """Compatible model response."""
    id: int
    product_id: int = Field(alias="productId")

    class Config:
        populate_by_name = True
        from_attributes = True


# ============== Product Models ==============

class ProductBase(BaseModel):
    """Base product model."""
    slug: str
    smart_article: Optional[str] = Field(None, alias="smartArticle")
    name: str
    brand_id: int = Field(alias="brandId")
    sku: List[str] = Field(default_factory=list)
    description_short: Optional[str] = Field(None, alias="descriptionShort")
    price_local_rub: Decimal = Field(alias="priceLocalRub")
    price_international_rub: Decimal = Field(alias="priceInternationalRub")
    in_stock: bool = Field(default=False, alias="inStock")
    quantity_available: int = Field(default=0, alias="quantityAvailable")
    delivery_time_local: Optional[str] = Field(None, alias="deliveryTimeLocal")
    delivery_time_international: Optional[str] = Field(None, alias="deliveryTimeInternational")
    category_id: Optional[int] = Field(None, alias="categoryId")
    vehicle_type_id: Optional[int] = Field(None, alias="vehicleTypeId")
    images: List[str] = Field(default_factory=list)
    deal_type: Optional[Literal["hot", "free-shipping"]] = Field(None, alias="dealType")
    rating: Optional[Decimal] = None

    class Config:
        populate_by_name = True


class ProductCreate(ProductBase):
    """Product creation request."""
    pass


class ProductUpdate(BaseModel):
    """Product update request (all fields optional)."""
    slug: Optional[str] = None
    smart_article: Optional[str] = Field(None, alias="smartArticle")
    name: Optional[str] = None
    brand_id: Optional[int] = Field(None, alias="brandId")
    sku: Optional[List[str]] = None
    description_short: Optional[str] = Field(None, alias="descriptionShort")
    price_local_rub: Optional[Decimal] = Field(None, alias="priceLocalRub")
    price_international_rub: Optional[Decimal] = Field(None, alias="priceInternationalRub")
    in_stock: Optional[bool] = Field(None, alias="inStock")
    quantity_available: Optional[int] = Field(None, alias="quantityAvailable")
    delivery_time_local: Optional[str] = Field(None, alias="deliveryTimeLocal")
    delivery_time_international: Optional[str] = Field(None, alias="deliveryTimeInternational")
    category_id: Optional[int] = Field(None, alias="categoryId")
    vehicle_type_id: Optional[int] = Field(None, alias="vehicleTypeId")
    images: Optional[List[str]] = None
    deal_type: Optional[Literal["hot", "free-shipping"]] = Field(None, alias="dealType")
    rating: Optional[Decimal] = None

    class Config:
        populate_by_name = True


class ProductResponse(BaseModel):
    """Product response with transformed data."""
    id: str  # Converted to string for frontend
    slug: str
    smart_article: Optional[str] = Field(None, alias="smartArticle")
    name: str
    brand_id: str = Field(alias="brandId")  # Converted to string
    brand: str  # Brand name added
    sku: List[str] = Field(default_factory=list)
    description_short: Optional[str] = Field(None, alias="descriptionShort")
    price_local_rub: float = Field(alias="priceLocalRub")  # Converted to float
    price_international_rub: float = Field(alias="priceInternationalRub")  # Converted to float
    in_stock: bool = Field(alias="inStock")
    quantity_available: int = Field(alias="quantityAvailable")
    delivery_time_local: Optional[str] = Field(None, alias="deliveryTimeLocal")
    delivery_time_international: Optional[str] = Field(None, alias="deliveryTimeInternational")
    category_id: Optional[str] = Field(None, alias="categoryId")  # Converted to string
    vehicle_type_id: Optional[str] = Field(None, alias="vehicleTypeId")  # Converted to string
    images: List[str] = Field(default_factory=list)
    deal_type: Optional[Literal["hot", "free-shipping"]] = Field(None, alias="dealType")
    rating: Optional[float] = None  # Converted to float
    created_at: datetime = Field(alias="createdAt")
    compatible_models: List[CompatibleModel] = Field(default_factory=list, alias="compatibleModels")

    class Config:
        populate_by_name = True
        from_attributes = True


class ProductListResponse(BaseModel):
    """Product list response with pagination."""
    products: List[ProductResponse]
    total: int


# ============== Cart Models ==============

class CartItemBase(BaseModel):
    """Base cart item model."""
    product_id: int = Field(alias="productId")
    quantity: int = Field(ge=1)
    is_international_order: bool = Field(alias="isInternationalOrder")

    class Config:
        populate_by_name = True


class CartItemCreate(CartItemBase):
    """Cart item creation request."""
    pass


class CartItemUpdate(BaseModel):
    """Cart item update request."""
    quantity: int = Field(ge=0)


class CartItem(BaseModel):
    """Cart item response."""
    id: int
    session_id: str = Field(alias="sessionId")
    product_id: int = Field(alias="productId")
    quantity: int
    is_international_order: bool = Field(alias="isInternationalOrder")
    added_at: datetime = Field(alias="addedAt")

    class Config:
        populate_by_name = True
        from_attributes = True


class CartItemWithProduct(CartItem):
    """Cart item with full product details."""
    product: ProductResponse


# ============== Site Settings Models ==============

class SiteSettingBase(BaseModel):
    """Base site setting model."""
    key: str
    value: str
    description: Optional[str] = None


class SiteSettingCreate(SiteSettingBase):
    """Site setting creation/update request."""
    pass


class SiteSetting(SiteSettingBase):
    """Site setting response."""
    updated_at: datetime = Field(alias="updatedAt")

    class Config:
        populate_by_name = True
        from_attributes = True


# ============== Sync Models ==============

class SyncConnectionTest(BaseModel):
    """Sync connection test response."""
    success: bool
    message: str


class SyncProductsResponse(BaseModel):
    """Sync products response."""
    success: bool
    brands_created: int = Field(alias="brandsCreated")
    categories_created: int = Field(alias="categoriesCreated")
    vehicle_types_created: int = Field(alias="vehicleTypesCreated")
    products_created: int = Field(alias="productsCreated")
    products_updated: int = Field(alias="productsUpdated")
    products_skipped: int = Field(alias="productsSkipped")
    total_smart_products: int = Field(alias="totalSmartProducts")

    class Config:
        populate_by_name = True


# ============== Query Parameters ==============

class ProductFilterParams(BaseModel):
    """Query parameters for product filtering."""
    brand_id: Optional[int] = Field(None, alias="brandId")
    category_id: Optional[int] = Field(None, alias="categoryId")
    vehicle_type_id: Optional[int] = Field(None, alias="vehicleTypeId")
    min_price: Optional[float] = Field(None, alias="minPrice")
    max_price: Optional[float] = Field(None, alias="maxPrice")
    in_stock: Optional[bool] = Field(None, alias="inStock")
    limit: int = Field(20, ge=1, le=100)
    offset: int = Field(0, ge=0)

    class Config:
        populate_by_name = True


class ProductSearchParams(BaseModel):
    """Query parameters for product search."""
    q: str = Field(..., min_length=1)
    limit: int = Field(20, ge=1, le=100)


# ============== Error Models ==============

class ErrorResponse(BaseModel):
    """Generic error response."""
    error: str
    details: Optional[dict] = None
