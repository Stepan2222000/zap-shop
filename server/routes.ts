import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertProductSchema, insertBrandSchema, insertCompatibleModelSchema, insertCartItemSchema, insertSiteSettingSchema, insertCategorySchema, insertVehicleTypeSchema } from "@shared/schema";
import { z } from "zod";
import { transformProducts } from "./api-helpers";
import { setExternalDbUrl, testExternalConnection, fetchExternalBrands, fetchExternalCategories, fetchExternalVehicleTypes, fetchExternalProducts } from "./external-db";
import "./types";

export async function registerRoutes(app: Express): Promise<Server> {
  // Brands endpoints
  app.get("/api/brands", async (req, res) => {
    try {
      const brands = await storage.getBrands();
      res.json(brands);
    } catch (error) {
      console.error("Error fetching brands:", error);
      res.status(500).json({ error: "Failed to fetch brands" });
    }
  });

  app.get("/api/brands/:slug", async (req, res) => {
    try {
      const brand = await storage.getBrandBySlug(req.params.slug);
      if (!brand) {
        return res.status(404).json({ error: "Brand not found" });
      }
      res.json(brand);
    } catch (error) {
      console.error("Error fetching brand:", error);
      res.status(500).json({ error: "Failed to fetch brand" });
    }
  });

  app.post("/api/brands", async (req, res) => {
    try {
      const validatedData = insertBrandSchema.parse(req.body);
      const brand = await storage.createBrand(validatedData);
      res.status(201).json(brand);
    } catch (error) {
      console.error("Error creating brand:", error);
      res.status(400).json({ error: "Invalid brand data" });
    }
  });

  app.patch("/api/brands/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const validatedData = insertBrandSchema.partial().parse(req.body);
      const brand = await storage.updateBrand(id, validatedData);
      if (!brand) {
        return res.status(404).json({ error: "Brand not found" });
      }
      res.json(brand);
    } catch (error) {
      console.error("Error updating brand:", error);
      res.status(400).json({ error: "Invalid brand data" });
    }
  });

  app.delete("/api/brands/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      await storage.deleteBrand(id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting brand:", error);
      res.status(500).json({ error: "Failed to delete brand" });
    }
  });

  // Categories endpoints
  app.get("/api/categories", async (req, res) => {
    try {
      const categories = await storage.getCategories();
      res.json(categories);
    } catch (error) {
      console.error("Error fetching categories:", error);
      res.status(500).json({ error: "Failed to fetch categories" });
    }
  });

  app.post("/api/categories", async (req, res) => {
    try {
      const validatedData = insertCategorySchema.parse(req.body);
      const category = await storage.createCategory(validatedData);
      res.status(201).json(category);
    } catch (error) {
      console.error("Error creating category:", error);
      res.status(400).json({ error: "Invalid category data" });
    }
  });

  app.patch("/api/categories/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const validatedData = insertCategorySchema.partial().parse(req.body);
      const category = await storage.updateCategory(id, validatedData);
      if (!category) {
        return res.status(404).json({ error: "Category not found" });
      }
      res.json(category);
    } catch (error) {
      console.error("Error updating category:", error);
      res.status(400).json({ error: "Invalid category data" });
    }
  });

  app.delete("/api/categories/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      await storage.deleteCategory(id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting category:", error);
      res.status(500).json({ error: "Failed to delete category" });
    }
  });

  // Vehicle types endpoints
  app.get("/api/vehicle-types", async (req, res) => {
    try {
      const vehicleTypes = await storage.getVehicleTypes();
      res.json(vehicleTypes);
    } catch (error) {
      console.error("Error fetching vehicle types:", error);
      res.status(500).json({ error: "Failed to fetch vehicle types" });
    }
  });

  app.post("/api/vehicle-types", async (req, res) => {
    try {
      const validatedData = insertVehicleTypeSchema.parse(req.body);
      const vehicleType = await storage.createVehicleType(validatedData);
      res.status(201).json(vehicleType);
    } catch (error) {
      console.error("Error creating vehicle type:", error);
      res.status(400).json({ error: "Invalid vehicle type data" });
    }
  });

  app.patch("/api/vehicle-types/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const validatedData = insertVehicleTypeSchema.partial().parse(req.body);
      const vehicleType = await storage.updateVehicleType(id, validatedData);
      if (!vehicleType) {
        return res.status(404).json({ error: "Vehicle type not found" });
      }
      res.json(vehicleType);
    } catch (error) {
      console.error("Error updating vehicle type:", error);
      res.status(400).json({ error: "Invalid vehicle type data" });
    }
  });

  app.delete("/api/vehicle-types/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      await storage.deleteVehicleType(id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting vehicle type:", error);
      res.status(500).json({ error: "Failed to delete vehicle type" });
    }
  });

  // Products endpoints
  app.get("/api/products", async (req, res) => {
    try {
      const filters = {
        brandId: req.query.brandId ? parseInt(req.query.brandId as string) : undefined,
        categoryId: req.query.categoryId ? parseInt(req.query.categoryId as string) : undefined,
        vehicleTypeId: req.query.vehicleTypeId ? parseInt(req.query.vehicleTypeId as string) : undefined,
        minPrice: req.query.minPrice ? parseFloat(req.query.minPrice as string) : undefined,
        maxPrice: req.query.maxPrice ? parseFloat(req.query.maxPrice as string) : undefined,
        inStock: req.query.inStock === 'true',
        limit: req.query.limit ? parseInt(req.query.limit as string) : 20,
        offset: req.query.offset ? parseInt(req.query.offset as string) : 0,
      };

      const result = await storage.getProducts(filters);
      
      // Create brands map for transformation
      const brandsData = await storage.getBrands();
      const brandsMap = new Map(brandsData.map(b => [b.id, b.name]));
      
      const transformedProducts = await transformProducts(result.products, brandsMap, true);
      
      res.json({
        products: transformedProducts,
        total: result.total
      });
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  app.get("/api/products/featured", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 8;
      const products = await storage.getFeaturedProducts(limit);
      
      // Create brands map for transformation
      const brandsData = await storage.getBrands();
      const brandsMap = new Map(brandsData.map(b => [b.id, b.name]));
      
      const transformedProducts = await transformProducts(products, brandsMap, true);
      res.json(transformedProducts);
    } catch (error) {
      console.error("Error fetching featured products:", error);
      res.status(500).json({ error: "Failed to fetch featured products" });
    }
  });

  app.get("/api/products/search", async (req, res) => {
    try {
      const query = req.query.q as string;
      if (!query || query.trim().length === 0) {
        return res.json([]);
      }

      const limit = req.query.limit ? parseInt(req.query.limit as string) : 20;
      const products = await storage.searchProducts(query, limit);
      
      // Create brands map for transformation
      const brandsData = await storage.getBrands();
      const brandsMap = new Map(brandsData.map(b => [b.id, b.name]));
      
      const transformedProducts = await transformProducts(products, brandsMap, true);
      res.json(transformedProducts);
    } catch (error) {
      console.error("Error searching products:", error);
      res.status(500).json({ error: "Failed to search products" });
    }
  });

  app.get("/api/products/:slug", async (req, res) => {
    try {
      const product = await storage.getProductBySlug(req.params.slug);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      
      // Get brand name
      const brands = await storage.getBrands();
      const brandName = brands.find(b => b.id === product.brandId)?.name || 'Unknown';
      
      // Get compatible models
      const compatibleModels = await storage.getCompatibleModelsForProducts([product.id]);
      
      const { id, brandId, priceCurrentRub, priceOldRub, rating, ...rest } = product;
      const transformed = {
        ...rest,
        id: String(id),
        priceCurrentRub: parseFloat(priceCurrentRub),
        priceOldRub: priceOldRub ? parseFloat(priceOldRub) : null,
        rating: rating ? parseFloat(rating) : null,
        brand: brandName,
        compatibleModels: compatibleModels,
      };
      
      res.json(transformed);
    } catch (error) {
      console.error("Error fetching product:", error);
      res.status(500).json({ error: "Failed to fetch product" });
    }
  });

  app.post("/api/products", async (req, res) => {
    try {
      const validatedData = insertProductSchema.parse(req.body);
      const product = await storage.createProduct(validatedData);
      res.status(201).json(product);
    } catch (error) {
      console.error("Error creating product:", error);
      res.status(400).json({ error: "Invalid product data" });
    }
  });

  app.patch("/api/products/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const validatedData = insertProductSchema.partial().parse(req.body);
      const product = await storage.updateProduct(id, validatedData);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      console.error("Error updating product:", error);
      res.status(400).json({ error: "Invalid product data" });
    }
  });

  app.delete("/api/products/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      await storage.deleteProduct(id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting product:", error);
      res.status(500).json({ error: "Failed to delete product" });
    }
  });

  // Compatible models endpoints
  app.get("/api/products/:slug/compatible-models", async (req, res) => {
    try {
      const product = await storage.getProductBySlug(req.params.slug);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }

      const models = await storage.getCompatibleModels(product.id);
      res.json(models);
    } catch (error) {
      console.error("Error fetching compatible models:", error);
      res.status(500).json({ error: "Failed to fetch compatible models" });
    }
  });

  app.post("/api/products/:productId/compatible-models", async (req, res) => {
    try {
      const productId = parseInt(req.params.productId);
      const validatedData = insertCompatibleModelSchema.parse({ ...req.body, productId });
      const model = await storage.createCompatibleModel(validatedData);
      res.status(201).json(model);
    } catch (error) {
      console.error("Error creating compatible model:", error);
      res.status(400).json({ error: "Invalid compatible model data" });
    }
  });

  // Cart endpoints
  app.get("/api/cart", async (req, res) => {
    try {
      // Initialize session to ensure it persists
      if (!req.session.initialized) {
        req.session.initialized = true;
      }
      
      const sessionId = req.sessionID;
      console.log(`[Cart GET] sessionId: ${sessionId}`);
      await storage.getOrCreateCartSession(sessionId);
      const items = await storage.getCartItems(sessionId);
      console.log(`[Cart GET] Found ${items.length} items for session ${sessionId}`);
      res.json(items);
    } catch (error) {
      console.error("Error fetching cart:", error);
      res.status(500).json({ error: "Failed to fetch cart" });
    }
  });

  app.post("/api/cart", async (req, res) => {
    try {
      // Initialize session to ensure it persists
      if (!req.session.initialized) {
        req.session.initialized = true;
      }
      
      const sessionId = req.sessionID;
      console.log(`[Cart POST] sessionId: ${sessionId}, productId: ${req.body.productId}`);
      await storage.getOrCreateCartSession(sessionId);
      
      const validatedData = insertCartItemSchema.parse({
        ...req.body,
        sessionId,
      });
      
      const item = await storage.addToCart(validatedData);
      console.log(`[Cart POST] Added item ${item.id} to session ${sessionId}`);
      res.status(201).json(item);
    } catch (error) {
      console.error("Error adding to cart:", error);
      res.status(400).json({ error: "Invalid cart item data" });
    }
  });

  app.patch("/api/cart/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const validationSchema = z.object({
        quantity: z.number().int().min(0),
      });
      
      const { quantity } = validationSchema.parse(req.body);
      const item = await storage.updateCartItemQuantity(id, quantity);
      res.json(item);
    } catch (error) {
      console.error("Error updating cart item:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid quantity" });
      }
      res.status(500).json({ error: "Failed to update cart item" });
    }
  });

  app.delete("/api/cart/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      await storage.removeFromCart(id);
      res.status(204).send();
    } catch (error) {
      console.error("Error removing from cart:", error);
      res.status(500).json({ error: "Failed to remove from cart" });
    }
  });

  app.delete("/api/cart", async (req, res) => {
    try {
      const sessionId = req.sessionID;
      await storage.clearCart(sessionId);
      res.status(204).send();
    } catch (error) {
      console.error("Error clearing cart:", error);
      res.status(500).json({ error: "Failed to clear cart" });
    }
  });

  // Site settings endpoints
  app.get("/api/settings", async (req, res) => {
    try {
      const settings = await storage.getAllSettings();
      res.json(settings);
    } catch (error) {
      console.error("Error fetching settings:", error);
      res.status(500).json({ error: "Failed to fetch settings" });
    }
  });

  app.get("/api/settings/:key", async (req, res) => {
    try {
      const setting = await storage.getSetting(req.params.key);
      if (!setting) {
        return res.status(404).json({ error: "Setting not found" });
      }
      res.json(setting);
    } catch (error) {
      console.error("Error fetching setting:", error);
      res.status(500).json({ error: "Failed to fetch setting" });
    }
  });

  app.post("/api/settings", async (req, res) => {
    try {
      const validatedData = insertSiteSettingSchema.parse(req.body);
      const setting = await storage.setSetting(validatedData);
      res.status(201).json(setting);
    } catch (error) {
      console.error("Error saving setting:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid setting data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to save setting" });
    }
  });

  app.delete("/api/settings/:key", async (req, res) => {
    try {
      await storage.deleteSetting(req.params.key);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting setting:", error);
      res.status(500).json({ error: "Failed to delete setting" });
    }
  });

  // Sync endpoints
  app.post("/api/sync/test-connection", async (req, res) => {
    try {
      // Load external DB URL from settings
      const externalDbSetting = await storage.getSetting("external_db_url");
      if (!externalDbSetting?.value) {
        return res.status(400).json({ error: "External database URL not configured" });
      }

      setExternalDbUrl(externalDbSetting.value);
      await testExternalConnection();
      
      res.json({ success: true, message: "Successfully connected to external database" });
    } catch (error) {
      console.error("Connection test error:", error);
      res.status(500).json({ 
        error: "Connection failed", 
        message: error instanceof Error ? error.message : "Unknown error" 
      });
    }
  });

  app.post("/api/sync/products", async (req, res) => {
    try {
      // Load external DB URL from settings
      const externalDbSetting = await storage.getSetting("external_db_url");
      if (!externalDbSetting?.value) {
        return res.status(400).json({ error: "External database URL not configured" });
      }

      setExternalDbUrl(externalDbSetting.value);

      // Fetch data from external database
      console.log("Fetching brands from external DB...");
      const externalBrands = await fetchExternalBrands();
      
      console.log("Fetching categories from external DB...");
      const externalCategories = await fetchExternalCategories();
      
      console.log("Fetching vehicle types from external DB...");
      const externalVehicleTypes = await fetchExternalVehicleTypes();
      
      console.log("Fetching products from external DB...");
      const externalProducts = await fetchExternalProducts();

      // Import brands and create mapping
      const brandIdMapping = new Map<number, number>();
      let brandsImported = 0;
      
      for (const externalBrand of externalBrands) {
        const existingBrand = await storage.getBrandBySlug(externalBrand.slug);
        if (existingBrand) {
          brandIdMapping.set(externalBrand.externalId, existingBrand.id);
        } else {
          const { externalId, ...brandData } = externalBrand;
          const newBrand = await storage.createBrand(brandData);
          brandIdMapping.set(externalId, newBrand.id);
          brandsImported++;
        }
      }

      // Import categories and create mapping
      const categoryIdMapping = new Map<number, number>();
      let categoriesImported = 0;
      
      for (const externalCategory of externalCategories) {
        const existingCategory = (await storage.getCategories()).find(c => c.slug === externalCategory.slug);
        if (existingCategory) {
          categoryIdMapping.set(externalCategory.externalId, existingCategory.id);
        } else {
          const { externalId, ...categoryData } = externalCategory;
          const newCategory = await storage.createCategory(categoryData);
          categoryIdMapping.set(externalId, newCategory.id);
          categoriesImported++;
        }
      }

      // Import vehicle types and create mapping
      const vehicleTypeIdMapping = new Map<number, number>();
      let vehicleTypesImported = 0;
      
      for (const externalVehicleType of externalVehicleTypes) {
        const existingVehicleType = (await storage.getVehicleTypes()).find(vt => vt.slug === externalVehicleType.slug);
        if (existingVehicleType) {
          vehicleTypeIdMapping.set(externalVehicleType.externalId, existingVehicleType.id);
        } else {
          const { externalId, ...vehicleTypeData } = externalVehicleType;
          const newVehicleType = await storage.createVehicleType(vehicleTypeData);
          vehicleTypeIdMapping.set(externalId, newVehicleType.id);
          vehicleTypesImported++;
        }
      }

      // Import products
      let productsImported = 0;
      
      for (const externalProduct of externalProducts) {
        // Generate slug from name
        const slug = externalProduct.name.toLowerCase()
          .replace(/[^a-z0-9\s-]/g, '')
          .replace(/\s+/g, '-');

        // Map IDs from external to internal
        const brandId = brandIdMapping.get(externalProduct.brand_id);
        if (!brandId) {
          console.warn(`Brand ID ${externalProduct.brand_id} not found for product: ${externalProduct.name}`);
          continue;
        }

        const categoryId = externalProduct.category_id 
          ? categoryIdMapping.get(externalProduct.category_id) 
          : null;
        
        const vehicleTypeId = externalProduct.vehicle_type_id 
          ? vehicleTypeIdMapping.get(externalProduct.vehicle_type_id) 
          : null;

        // Ensure sku is array
        const skuArray = Array.isArray(externalProduct.sku) 
          ? externalProduct.sku 
          : [externalProduct.sku];

        // Check if product already exists by slug
        const existingProduct = await storage.getProductBySlug(slug);
        
        if (existingProduct) {
          // Update existing product
          await storage.updateProduct(existingProduct.id, {
            name: externalProduct.name,
            sku: skuArray,
            priceCurrentRub: externalProduct.price.toString(),
            descriptionShort: externalProduct.description,
            brandId,
            categoryId,
            vehicleTypeId,
            images: externalProduct.images,
            inStock: externalProduct.in_stock,
            quantityAvailable: externalProduct.quantity_available || null,
          });
        } else {
          // Create new product
          await storage.createProduct({
            name: externalProduct.name,
            slug,
            sku: skuArray,
            priceCurrentRub: externalProduct.price.toString(),
            descriptionShort: externalProduct.description,
            brandId,
            categoryId,
            vehicleTypeId,
            images: externalProduct.images,
            inStock: externalProduct.in_stock,
            quantityAvailable: externalProduct.quantity_available || undefined,
          });
          productsImported++;
        }
      }

      res.json({
        success: true,
        brandsImported,
        categoriesImported,
        vehicleTypesImported,
        productsImported,
        totalProducts: externalProducts.length,
      });
    } catch (error) {
      console.error("Sync error:", error);
      res.status(500).json({ 
        error: "Sync failed", 
        message: error instanceof Error ? error.message : "Unknown error" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
