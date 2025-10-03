import { neonConfig, neon } from "@neondatabase/serverless";
import ws from "ws";
import type { InsertBrand, InsertCategory, InsertVehicleType, InsertProduct } from "@shared/schema";

neonConfig.webSocketConstructor = ws;

let externalDbUrl: string | null = null;

export function setExternalDbUrl(url: string) {
  externalDbUrl = url;
}

export function getExternalDbUrl(): string | null {
  return externalDbUrl;
}

export async function testExternalConnection(): Promise<boolean> {
  if (!externalDbUrl) {
    throw new Error("External database URL not configured");
  }

  try {
    const sql = neon(externalDbUrl);
    await sql`SELECT 1`;
    return true;
  } catch (error) {
    console.error("External DB connection error:", error);
    throw new Error("Failed to connect to external database");
  }
}

interface ExternalBrand extends InsertBrand {
  externalId: number;
}

export async function fetchExternalBrands(): Promise<ExternalBrand[]> {
  if (!externalDbUrl) {
    throw new Error("External database URL not configured");
  }

  const sql = neon(externalDbUrl);
  
  try {
    const result = await sql`
      SELECT 
        id,
        name,
        logo_url,
        LOWER(REGEXP_REPLACE(name, '[^a-zA-Z0-9]+', '-', 'g')) as slug
      FROM brands
    `;
    
    return result.map(row => ({
      externalId: Number(row.id),
      name: row.name,
      slug: row.slug,
      logoUrl: row.logo_url || null,
    }));
  } catch (error) {
    console.error("Error fetching external brands:", error);
    throw new Error("Failed to fetch brands from external database");
  }
}

interface ExternalCategory extends InsertCategory {
  externalId: number;
}

export async function fetchExternalCategories(): Promise<ExternalCategory[]> {
  if (!externalDbUrl) {
    throw new Error("External database URL not configured");
  }

  const sql = neon(externalDbUrl);
  
  try {
    const result = await sql`
      SELECT 
        id,
        name,
        LOWER(REGEXP_REPLACE(name, '[^a-zA-Z0-9]+', '-', 'g')) as slug
      FROM categories
    `;
    
    return result.map(row => ({
      externalId: Number(row.id),
      name: row.name,
      slug: row.slug,
    }));
  } catch (error) {
    console.error("Error fetching external categories:", error);
    throw new Error("Failed to fetch categories from external database");
  }
}

interface ExternalVehicleType extends InsertVehicleType {
  externalId: number;
}

export async function fetchExternalVehicleTypes(): Promise<ExternalVehicleType[]> {
  if (!externalDbUrl) {
    throw new Error("External database URL not configured");
  }

  const sql = neon(externalDbUrl);
  
  try {
    const result = await sql`
      SELECT 
        id,
        name,
        LOWER(REGEXP_REPLACE(name, '[^a-zA-Z0-9]+', '-', 'g')) as slug
      FROM vehicle_types
    `;
    
    return result.map(row => ({
      externalId: Number(row.id),
      name: row.name,
      slug: row.slug,
    }));
  } catch (error) {
    console.error("Error fetching external vehicle types:", error);
    throw new Error("Failed to fetch vehicle types from external database");
  }
}

interface ExternalProduct {
  name: string;
  sku: string | string[];
  price: number;
  description: string;
  brand_id: number;
  category_id?: number;
  vehicle_type_id?: number;
  images: string[];
  in_stock: boolean;
  quantity_available?: number;
}

export async function fetchExternalProducts(): Promise<ExternalProduct[]> {
  if (!externalDbUrl) {
    throw new Error("External database URL not configured");
  }

  const sql = neon(externalDbUrl);
  
  try {
    const result = await sql`
      SELECT 
        name,
        sku,
        price,
        description,
        brand_id,
        category_id,
        vehicle_type_id,
        images,
        in_stock,
        quantity_available
      FROM products
    `;
    
    return result.map(row => ({
      name: row.name,
      sku: row.sku,
      price: Number(row.price),
      description: row.description || '',
      brand_id: Number(row.brand_id),
      category_id: row.category_id ? Number(row.category_id) : undefined,
      vehicle_type_id: row.vehicle_type_id ? Number(row.vehicle_type_id) : undefined,
      images: Array.isArray(row.images) ? row.images : [],
      in_stock: Boolean(row.in_stock),
      quantity_available: row.quantity_available ? Number(row.quantity_available) : undefined,
    }));
  } catch (error) {
    console.error("Error fetching external products:", error);
    throw new Error("Failed to fetch products from external database");
  }
}
