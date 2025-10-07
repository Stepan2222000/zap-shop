import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp, serial, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const brands = pgTable("brands", {
  id: serial("id").primaryKey(),
  name: text("name").notNull().unique(),
  slug: text("slug").notNull().unique(),
  logoUrl: text("logo_url"),
  productCount: integer("product_count").default(0),
});

export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  name: text("name").notNull().unique(),
  slug: text("slug").notNull().unique(),
});

export const vehicleTypes = pgTable("vehicle_types", {
  id: serial("id").primaryKey(),
  name: text("name").notNull().unique(),
  slug: text("slug").notNull().unique(),
});

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  smartArticle: varchar("smart_article", { length: 15 }).unique(),
  name: text("name").notNull(),
  brandId: integer("brand_id").notNull().references(() => brands.id),
  sku: text("sku").array().notNull().default(sql`ARRAY[]::text[]`),
  descriptionShort: text("description_short"),
  priceLocalRub: decimal("price_local_rub", { precision: 10, scale: 2 }).notNull(),
  priceInternationalRub: decimal("price_international_rub", { precision: 10, scale: 2 }).notNull(),
  inStock: boolean("in_stock").default(false),
  quantityAvailable: integer("quantity_available").default(0),
  deliveryTimeLocal: text("delivery_time_local"),
  deliveryTimeInternational: text("delivery_time_international"),
  categoryId: integer("category_id").references(() => categories.id),
  vehicleTypeId: integer("vehicle_type_id").references(() => vehicleTypes.id),
  images: text("images").array().default(sql`ARRAY[]::text[]`),
  dealType: text("deal_type"),
  rating: decimal("rating", { precision: 2, scale: 1 }),
  createdAt: timestamp("created_at").defaultNow(),
});

export const compatibleModels = pgTable("compatible_models", {
  id: serial("id").primaryKey(),
  productId: integer("product_id").notNull().references(() => products.id, { onDelete: 'cascade' }),
  brandName: text("brand_name").notNull(),
  modelName: text("model_name").notNull(),
  years: text("years").notNull(),
});

export const cartSessions = pgTable("cart_sessions", {
  id: text("id").primaryKey(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const cartItems = pgTable("cart_items", {
  id: serial("id").primaryKey(),
  sessionId: text("session_id").notNull().references(() => cartSessions.id, { onDelete: 'cascade' }),
  productId: integer("product_id").notNull().references(() => products.id),
  quantity: integer("quantity").notNull().default(1),
  isInternationalOrder: boolean("is_international_order").default(false).notNull(),
  addedAt: timestamp("added_at").defaultNow(),
});

export const siteSettings = pgTable("site_settings", {
  key: varchar("key", { length: 100 }).primaryKey(),
  value: text("value").notNull(),
  description: text("description"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Zod schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertBrandSchema = createInsertSchema(brands).omit({
  id: true,
  productCount: true,
});

export const insertCategorySchema = createInsertSchema(categories).omit({
  id: true,
});

export const insertVehicleTypeSchema = createInsertSchema(vehicleTypes).omit({
  id: true,
});

export const insertProductSchema = createInsertSchema(products).omit({
  id: true,
  createdAt: true,
}).extend({
  sku: z.array(z.string().min(1, "Артикул не может быть пустым")).min(1, "Необходим хотя бы один артикул"),
  priceLocalRub: z.string().or(z.number()),
  priceInternationalRub: z.string().or(z.number()),
  deliveryTimeLocal: z.string().optional(),
  deliveryTimeInternational: z.string().optional(),
  rating: z.string().or(z.number()).optional(),
});

export const insertCompatibleModelSchema = createInsertSchema(compatibleModels).omit({
  id: true,
});

export const insertCartItemSchema = createInsertSchema(cartItems).omit({
  id: true,
  addedAt: true,
});

export const insertSiteSettingSchema = createInsertSchema(siteSettings).omit({
  updatedAt: true,
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertBrand = z.infer<typeof insertBrandSchema>;
export type Brand = typeof brands.$inferSelect;

export type InsertCategory = z.infer<typeof insertCategorySchema>;
export type Category = typeof categories.$inferSelect;

export type InsertVehicleType = z.infer<typeof insertVehicleTypeSchema>;
export type VehicleType = typeof vehicleTypes.$inferSelect;

export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof products.$inferSelect;

export type InsertCompatibleModel = z.infer<typeof insertCompatibleModelSchema>;
export type CompatibleModel = typeof compatibleModels.$inferSelect;

export type InsertCartItem = z.infer<typeof insertCartItemSchema>;
export type CartItem = typeof cartItems.$inferSelect;

export type CartSession = typeof cartSessions.$inferSelect;

export type InsertSiteSetting = z.infer<typeof insertSiteSettingSchema>;
export type SiteSetting = typeof siteSettings.$inferSelect;
