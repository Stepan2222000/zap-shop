import type { Product, Brand, CompatibleModel } from "@shared/schema";
import type { ProductResponse } from "@shared/types";
import { storage } from "./storage";

/**
 * Transform database product to API response format
 * - Convert decimal strings to numbers
 * - Add brand name
 */
export async function transformProduct(
  product: Product,
  getBrandName: (brandId: number) => Promise<string>
): Promise<ProductResponse> {
  const brand = await getBrandName(product.brandId);
  const { id, brandId, priceCurrentRub, priceOldRub, rating, dealType, ...rest } = product;
  
  return {
    ...rest,
    id: String(id),
    priceCurrentRub: parseFloat(priceCurrentRub),
    priceOldRub: priceOldRub ? parseFloat(priceOldRub) : null,
    rating: rating ? parseFloat(rating) : null,
    dealType: (dealType === "hot" || dealType === "free-shipping") ? dealType : null,
    brand,
  };
}

/**
 * Transform multiple products at once
 */
export async function transformProducts(
  products: Product[],
  brandsMap: Map<number, string>,
  includeCompatibleModels: boolean = false
): Promise<ProductResponse[]> {
  // If we need compatible models, fetch them for all products in a single query
  let compatibleModelsMap: Map<number, CompatibleModel[]> = new Map();
  
  if (includeCompatibleModels && products.length > 0) {
    const productIds = products.map(p => p.id);
    const allCompatibleModels = await storage.getCompatibleModelsForProducts(productIds);
    
    // Group compatible models by product ID
    allCompatibleModels.forEach(model => {
      if (!compatibleModelsMap.has(model.productId)) {
        compatibleModelsMap.set(model.productId, []);
      }
      compatibleModelsMap.get(model.productId)!.push(model);
    });
  }
  
  return products.map(product => ({
    id: String(product.id),
    slug: product.slug,
    name: product.name,
    sku: product.sku,
    descriptionShort: product.descriptionShort,
    priceCurrentRub: parseFloat(product.priceCurrentRub),
    priceOldRub: product.priceOldRub ? parseFloat(product.priceOldRub) : null,
    inStock: product.inStock,
    quantityAvailable: product.quantityAvailable,
    categoryId: product.categoryId,
    vehicleTypeId: product.vehicleTypeId,
    images: product.images,
    dealType: (product.dealType === "hot" || product.dealType === "free-shipping") ? product.dealType : null,
    rating: product.rating ? parseFloat(product.rating) : null,
    brand: brandsMap.get(product.brandId) || 'Unknown',
    createdAt: product.createdAt,
    compatibleModels: includeCompatibleModels ? compatibleModelsMap.get(product.id) : undefined,
  }));
}
