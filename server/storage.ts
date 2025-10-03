import { 
  type User, 
  type InsertUser, 
  type Brand, 
  type InsertBrand,
  type Category,
  type InsertCategory,
  type VehicleType,
  type InsertVehicleType,
  type Product,
  type InsertProduct,
  type CompatibleModel,
  type InsertCompatibleModel,
  type CartItem,
  type InsertCartItem,
  type CartSession,
  type SiteSetting,
  type InsertSiteSetting,
  users,
  brands,
  categories,
  vehicleTypes,
  products,
  compatibleModels,
  cartItems,
  cartSessions,
  siteSettings,
} from "@shared/schema";
import type { ProductWithBrand } from "@shared/types";
import { db } from "./db";
import { eq, and, or, sql, ilike, desc, inArray } from "drizzle-orm";
import { normalizeForSearch } from "./search-utils";

export interface IStorage {
  // User methods
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Brand methods
  getBrands(): Promise<Brand[]>;
  getBrandBySlug(slug: string): Promise<Brand | undefined>;
  createBrand(brand: InsertBrand): Promise<Brand>;
  updateBrand(id: number, brand: Partial<InsertBrand>): Promise<Brand | undefined>;
  deleteBrand(id: number): Promise<void>;
  updateBrandProductCount(brandId: number, count: number): Promise<void>;

  // Category methods
  getCategories(): Promise<Category[]>;
  getCategoryBySlug(slug: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
  updateCategory(id: number, category: Partial<InsertCategory>): Promise<Category | undefined>;
  deleteCategory(id: number): Promise<void>;

  // Vehicle type methods
  getVehicleTypes(): Promise<VehicleType[]>;
  createVehicleType(vehicleType: InsertVehicleType): Promise<VehicleType>;
  updateVehicleType(id: number, vehicleType: Partial<InsertVehicleType>): Promise<VehicleType | undefined>;
  deleteVehicleType(id: number): Promise<void>;

  // Product methods
  getProducts(filters?: {
    brandId?: number;
    categoryId?: number;
    vehicleTypeId?: number;
    minPrice?: number;
    maxPrice?: number;
    inStock?: boolean;
    limit?: number;
    offset?: number;
  }): Promise<{ products: Product[]; total: number }>;
  
  getProductBySlug(slug: string): Promise<Product | undefined>;
  getFeaturedProducts(limit?: number): Promise<Product[]>;
  searchProducts(query: string, limit?: number): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: number, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: number): Promise<void>;
  
  // Compatible models methods
  getCompatibleModels(productId: number): Promise<CompatibleModel[]>;
  createCompatibleModel(model: InsertCompatibleModel): Promise<CompatibleModel>;

  // Cart methods
  getOrCreateCartSession(sessionId: string): Promise<CartSession>;
  getCartItems(sessionId: string): Promise<Array<CartItem & { product: Product }>>;
  addToCart(item: InsertCartItem): Promise<CartItem>;
  updateCartItemQuantity(id: number, quantity: number): Promise<CartItem | undefined>;
  removeFromCart(id: number): Promise<void>;
  clearCart(sessionId: string): Promise<void>;

  // Site settings methods
  getAllSettings(): Promise<SiteSetting[]>;
  getSetting(key: string): Promise<SiteSetting | undefined>;
  setSetting(setting: InsertSiteSetting): Promise<SiteSetting>;
  deleteSetting(key: string): Promise<void>;
}

export class DbStorage implements IStorage {
  // User methods
  async getUser(id: number): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username));
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    return result[0];
  }

  // Brand methods
  async getBrands(): Promise<Brand[]> {
    return db.select().from(brands).orderBy(brands.name);
  }

  async getBrandBySlug(slug: string): Promise<Brand | undefined> {
    const result = await db.select().from(brands).where(eq(brands.slug, slug));
    return result[0];
  }

  async createBrand(brand: InsertBrand): Promise<Brand> {
    const result = await db.insert(brands).values(brand).returning();
    return result[0];
  }

  async updateBrand(id: number, brand: Partial<InsertBrand>): Promise<Brand | undefined> {
    const result = await db.update(brands).set(brand).where(eq(brands.id, id)).returning();
    return result[0];
  }

  async deleteBrand(id: number): Promise<void> {
    await db.delete(brands).where(eq(brands.id, id));
  }

  async updateBrandProductCount(brandId: number, count: number): Promise<void> {
    await db.update(brands).set({ productCount: count }).where(eq(brands.id, brandId));
  }

  // Category methods
  async getCategories(): Promise<Category[]> {
    return db.select().from(categories).orderBy(categories.name);
  }

  async getCategoryBySlug(slug: string): Promise<Category | undefined> {
    const result = await db.select().from(categories).where(eq(categories.slug, slug));
    return result[0];
  }

  async createCategory(category: InsertCategory): Promise<Category> {
    const result = await db.insert(categories).values(category).returning();
    return result[0];
  }

  async updateCategory(id: number, category: Partial<InsertCategory>): Promise<Category | undefined> {
    const result = await db.update(categories).set(category).where(eq(categories.id, id)).returning();
    return result[0];
  }

  async deleteCategory(id: number): Promise<void> {
    await db.delete(categories).where(eq(categories.id, id));
  }

  // Vehicle type methods
  async getVehicleTypes(): Promise<VehicleType[]> {
    return db.select().from(vehicleTypes).orderBy(vehicleTypes.name);
  }

  async createVehicleType(vehicleType: InsertVehicleType): Promise<VehicleType> {
    const result = await db.insert(vehicleTypes).values(vehicleType).returning();
    return result[0];
  }

  async updateVehicleType(id: number, vehicleType: Partial<InsertVehicleType>): Promise<VehicleType | undefined> {
    const result = await db.update(vehicleTypes).set(vehicleType).where(eq(vehicleTypes.id, id)).returning();
    return result[0];
  }

  async deleteVehicleType(id: number): Promise<void> {
    await db.delete(vehicleTypes).where(eq(vehicleTypes.id, id));
  }

  // Product methods
  async getProducts(filters?: {
    brandId?: number;
    categoryId?: number;
    vehicleTypeId?: number;
    minPrice?: number;
    maxPrice?: number;
    inStock?: boolean;
    limit?: number;
    offset?: number;
  }): Promise<{ products: Product[]; total: number }> {
    const conditions = [];

    if (filters?.brandId) {
      conditions.push(eq(products.brandId, filters.brandId));
    }
    if (filters?.categoryId) {
      conditions.push(eq(products.categoryId, filters.categoryId));
    }
    if (filters?.vehicleTypeId) {
      conditions.push(eq(products.vehicleTypeId, filters.vehicleTypeId));
    }
    if (filters?.inStock) {
      conditions.push(eq(products.inStock, true));
    }
    if (filters?.minPrice !== undefined) {
      conditions.push(sql`${products.priceCurrentRub}::numeric >= ${filters.minPrice}`);
    }
    if (filters?.maxPrice !== undefined) {
      conditions.push(sql`${products.priceCurrentRub}::numeric <= ${filters.maxPrice}`);
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    // Get total count
    const countResult = await db
      .select({ count: sql<number>`count(*)` })
      .from(products)
      .where(whereClause);
    const total = Number(countResult[0].count);

    // Get products with pagination
    const query = db
      .select()
      .from(products)
      .where(whereClause)
      .orderBy(desc(products.createdAt))
      .limit(filters?.limit || 20)
      .offset(filters?.offset || 0);

    const result = await query;

    return { products: result, total };
  }

  async getProductBySlug(slug: string): Promise<Product | undefined> {
    const result = await db.select().from(products).where(eq(products.slug, slug));
    return result[0];
  }

  async getFeaturedProducts(limit: number = 8): Promise<Product[]> {
    return db.select().from(products).where(eq(products.inStock, true)).orderBy(desc(products.createdAt)).limit(limit);
  }

  async searchProducts(query: string, limit: number = 20): Promise<Product[]> {
    const normalizedQuery = normalizeForSearch(query);
    
    // Build regex pattern with Cyrillic/Latin equivalence
    let regexPattern = '';
    for (const char of normalizedQuery) {
      const lower = char.toLowerCase();
      const upper = char.toUpperCase();
      
      // Character equivalence map
      const charMap: Record<string, string> = {
        'а': '[аa]', 'a': '[аa]',
        'в': '[вb]', 'b': '[вb]',
        'е': '[еe]', 'e': '[еe]',
        'к': '[кk]', 'k': '[кk]',
        'м': '[мm]', 'm': '[мm]',
        'н': '[нh]', 'h': '[нh]',
        'о': '[оo]', 'o': '[оo]',
        'р': '[рp]', 'p': '[рp]',
        'с': '[сc]', 'c': '[сc]',
        'т': '[тt]', 't': '[тt]',
        'у': '[уy]', 'y': '[уy]',
        'х': '[хx]', 'x': '[хx]',
      };
      
      if (charMap[lower]) {
        regexPattern += charMap[lower];
      } else {
        regexPattern += `[${lower}${upper}]`;
      }
    }
    
    const result = await db
      .select()
      .from(products)
      .where(
        or(
          sql`REPLACE(REPLACE(REPLACE(LOWER(${products.name}), '-', ''), '_', ''), ' ', '') ~ ${regexPattern}`,
          sql`EXISTS (
            SELECT 1 FROM unnest(${products.sku}) as sku_item
            WHERE REPLACE(REPLACE(REPLACE(LOWER(sku_item), '-', ''), '_', ''), ' ', '') ~ ${regexPattern}
          )`,
          sql`REPLACE(REPLACE(REPLACE(LOWER(COALESCE(${products.descriptionShort}, '')), '-', ''), '_', ''), ' ', '') ~ ${regexPattern}`
        )
      )
      .limit(limit);

    return result;
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const result = await db.insert(products).values(product as any).returning();
    return result[0];
  }

  async updateProduct(id: number, product: Partial<InsertProduct>): Promise<Product | undefined> {
    const result = await db.update(products).set(product as any).where(eq(products.id, id)).returning();
    return result[0];
  }

  async deleteProduct(id: number): Promise<void> {
    await db.delete(products).where(eq(products.id, id));
  }

  // Compatible models methods
  async getCompatibleModels(productId: number): Promise<CompatibleModel[]> {
    return db.select().from(compatibleModels).where(eq(compatibleModels.productId, productId));
  }

  async getCompatibleModelsForProducts(productIds: number[]): Promise<CompatibleModel[]> {
    if (productIds.length === 0) return [];
    return db.select().from(compatibleModels)
      .where(inArray(compatibleModels.productId, productIds))
      .orderBy(compatibleModels.productId);
  }

  async createCompatibleModel(model: InsertCompatibleModel): Promise<CompatibleModel> {
    const result = await db.insert(compatibleModels).values(model).returning();
    return result[0];
  }

  // Cart methods
  async getOrCreateCartSession(sessionId: string): Promise<CartSession> {
    let session = await db.select().from(cartSessions).where(eq(cartSessions.id, sessionId)).limit(1);
    
    if (session.length === 0) {
      const newSession = await db.insert(cartSessions).values({ id: sessionId }).returning();
      return newSession[0];
    }
    
    return session[0];
  }

  async getCartItems(sessionId: string): Promise<Array<CartItem & { product: Product }>> {
    const result = await db
      .select({
        id: cartItems.id,
        sessionId: cartItems.sessionId,
        productId: cartItems.productId,
        quantity: cartItems.quantity,
        addedAt: cartItems.addedAt,
        product: products,
      })
      .from(cartItems)
      .innerJoin(products, eq(cartItems.productId, products.id))
      .where(eq(cartItems.sessionId, sessionId));

    return result as Array<CartItem & { product: Product }>;
  }

  async addToCart(item: InsertCartItem): Promise<CartItem> {
    // Check if item already exists in cart
    const existing = await db
      .select()
      .from(cartItems)
      .where(and(eq(cartItems.sessionId, item.sessionId), eq(cartItems.productId, item.productId)));

    if (existing.length > 0) {
      // Update quantity
      const currentQuantity = existing[0].quantity || 0;
      const addQuantity = item.quantity || 1;
      const updated = await db
        .update(cartItems)
        .set({ quantity: currentQuantity + addQuantity })
        .where(eq(cartItems.id, existing[0].id))
        .returning();
      return updated[0];
    }

    // Insert new item
    const result = await db.insert(cartItems).values(item).returning();
    return result[0];
  }

  async updateCartItemQuantity(id: number, quantity: number): Promise<CartItem | undefined> {
    if (quantity <= 0) {
      await this.removeFromCart(id);
      return undefined;
    }

    const result = await db.update(cartItems).set({ quantity }).where(eq(cartItems.id, id)).returning();
    return result[0];
  }

  async removeFromCart(id: number): Promise<void> {
    await db.delete(cartItems).where(eq(cartItems.id, id));
  }

  async clearCart(sessionId: string): Promise<void> {
    await db.delete(cartItems).where(eq(cartItems.sessionId, sessionId));
  }

  // Site settings methods
  async getAllSettings(): Promise<SiteSetting[]> {
    return db.select().from(siteSettings).orderBy(siteSettings.key);
  }

  async getSetting(key: string): Promise<SiteSetting | undefined> {
    const result = await db.select().from(siteSettings).where(eq(siteSettings.key, key));
    return result[0];
  }

  async setSetting(setting: InsertSiteSetting): Promise<SiteSetting> {
    const result = await db
      .insert(siteSettings)
      .values({ ...setting, updatedAt: new Date() })
      .onConflictDoUpdate({
        target: siteSettings.key,
        set: { value: setting.value, description: setting.description, updatedAt: new Date() },
      })
      .returning();
    return result[0];
  }

  async deleteSetting(key: string): Promise<void> {
    await db.delete(siteSettings).where(eq(siteSettings.key, key));
  }
}

export const storage = new DbStorage();
