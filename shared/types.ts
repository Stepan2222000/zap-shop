import type { Product, Brand, Category, VehicleType, CartItem, CompatibleModel } from "./schema";

// Extended product type with joined data for frontend
export type ProductWithBrand = Product & {
  brandName: string;
  categoryName?: string | null;
  vehicleTypeName?: string | null;
};

// Cart item with full product details
export type CartItemWithProduct = CartItem & {
  product: ProductWithBrand;
};

// Product for API responses (with decimal prices as strings converted to numbers)
export type ProductResponse = Omit<Product, 'priceLocalRub' | 'priceInternationalRub' | 'rating' | 'id' | 'brandId' | 'dealType'> & {
  id: string; // Convert number ID to string for frontend
  priceLocalRub: number;
  priceInternationalRub: number;
  rating: number | null;
  brand: string; // brandName renamed to brand for ProductCard compatibility
  dealType?: "hot" | "free-shipping" | null;
  compatibleModels?: CompatibleModel[];
};
