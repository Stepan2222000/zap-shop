import { neonConfig, neon } from "@neondatabase/serverless";
import ws from "ws";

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

export interface ExternalSmartProduct {
  smart: string;
  наименование: string;
  бренд: string;
  артикул: string;
  тип_транспорта?: string;
  область_применения?: string;
  вес?: number;
  объем?: number;
}

export async function fetchExternalSmartProducts(): Promise<ExternalSmartProduct[]> {
  if (!externalDbUrl) {
    throw new Error("External database URL not configured");
  }

  const sql = neon(externalDbUrl);
  
  try {
    const result = await sql`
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
    `;
    
    return result.map(row => ({
      smart: row.smart,
      наименование: row.наименование,
      бренд: row.бренд,
      артикул: row.артикул,
      тип_транспорта: row.тип_транспорта || undefined,
      область_применения: row.область_применения || undefined,
      вес: row.вес ? Number(row.вес) : undefined,
      объем: row.объем ? Number(row.объем) : undefined,
    }));
  } catch (error) {
    console.error("Error fetching external smart products:", error);
    throw new Error("Failed to fetch smart products from external database");
  }
}

export function parseArrayField(field: string | null | undefined): string[] {
  if (!field) return [];
  
  return field
    .split(',')
    .map(item => item.trim())
    .filter(item => item.length > 0);
}
