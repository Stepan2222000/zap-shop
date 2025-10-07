import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertProductSchema, insertBrandSchema, insertCompatibleModelSchema, insertCartItemSchema, insertSiteSettingSchema, insertCategorySchema, insertVehicleTypeSchema } from "@shared/schema";
import { z } from "zod";
import { transformProducts } from "./api-helpers";
import { setExternalDbUrl, testExternalConnection, fetchExternalSmartProducts, parseArrayField } from "./external-db";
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
      
      const { id, brandId, priceLocalRub, priceInternationalRub, rating, ...rest } = product;
      const transformed = {
        ...rest,
        id: String(id),
        priceLocalRub: parseFloat(priceLocalRub),
        priceInternationalRub: parseFloat(priceInternationalRub),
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
      // Build external DB URL from settings
      const host = await storage.getSetting("external_db_host");
      const port = await storage.getSetting("external_db_port");
      const database = await storage.getSetting("external_db_database");
      const user = await storage.getSetting("external_db_user");
      const password = await storage.getSetting("external_db_password");

      if (!host || !port || !database || !user || !password) {
        return res.status(400).json({ error: "External database settings not configured" });
      }

      const externalDbUrl = `postgresql://${user.value}:${password.value}@${host.value}:${port.value}/${database.value}`;
      setExternalDbUrl(externalDbUrl);

      // Fetch smart products from external database
      console.log("Fetching smart products from external DB...");
      const smartProducts = await fetchExternalSmartProducts();
      console.log(`Fetched ${smartProducts.length} smart products`);

      let brandsCreated = 0;
      let categoriesCreated = 0;
      let vehicleTypesCreated = 0;
      let productsCreated = 0;
      let productsUpdated = 0;
      let productsSkipped = 0;

      // Get all existing data for lookups
      const allBrands = await storage.getBrands();
      const allCategories = await storage.getCategories();
      const allVehicleTypes = await storage.getVehicleTypes();

      for (const smartProduct of smartProducts) {
        try {
          // Parse brand names (comma-separated)
          const brandNames = parseArrayField(smartProduct.бренд);
          if (brandNames.length === 0) {
            console.warn(`No brands found for smart article: ${smartProduct.smart}`);
            productsSkipped++;
            continue;
          }

          // Use first brand as primary (one smart = one product with one brandId)
          const primaryBrandName = brandNames[0];
          
          // Find or create primary brand
          let primaryBrand = allBrands.find(b => b.name.toLowerCase() === primaryBrandName.toLowerCase());
          if (!primaryBrand) {
            const slug = primaryBrandName.toLowerCase()
              .replace(/[^a-z0-9\s-]/g, '')
              .replace(/\s+/g, '-');
            
            primaryBrand = await storage.createBrand({
              name: primaryBrandName,
              slug,
              logoUrl: null,
            });
            allBrands.push(primaryBrand);
            brandsCreated++;
          }

          // Parse SKUs (comma-separated)
          const skuArray = parseArrayField(smartProduct.артикул);
          if (skuArray.length === 0) {
            console.warn(`No SKUs found for smart article: ${smartProduct.smart}`);
            productsSkipped++;
            continue;
          }

          // Find or create vehicle type
          let vehicleTypeId: number | null = null;
          if (smartProduct.тип_транспорта) {
            let vehicleType = allVehicleTypes.find(vt => 
              vt.name.toLowerCase() === smartProduct.тип_транспорта!.toLowerCase()
            );
            
            if (!vehicleType) {
              const slug = smartProduct.тип_транспорта.toLowerCase()
                .replace(/[^a-z0-9\s-]/g, '')
                .replace(/\s+/g, '-');
              
              vehicleType = await storage.createVehicleType({
                name: smartProduct.тип_транспорта,
                slug,
              });
              allVehicleTypes.push(vehicleType);
              vehicleTypesCreated++;
            }
            vehicleTypeId = vehicleType.id;
          }

          // Find or create category
          let categoryId: number | null = null;
          if (smartProduct.область_применения) {
            let category = allCategories.find(c => 
              c.name.toLowerCase() === smartProduct.область_применения!.toLowerCase()
            );
            
            if (!category) {
              const slug = smartProduct.область_применения.toLowerCase()
                .replace(/[^a-z0-9\s-]/g, '')
                .replace(/\s+/g, '-');
              
              category = await storage.createCategory({
                name: smartProduct.область_применения,
                slug,
              });
              allCategories.push(category);
              categoriesCreated++;
            }
            categoryId = category.id;
          }

          // Generate product slug
          const slug = smartProduct.наименование.toLowerCase()
            .replace(/[^a-zа-я0-9\s-]/gi, '')
            .replace(/\s+/g, '-')
            .substring(0, 100);

          // Check if product exists by smartArticle
          const existingProductsResult = await storage.getProducts();
          const existingProduct = existingProductsResult.products.find(p => p.smartArticle === smartProduct.smart);

          // Get default delivery times
          const deliveryLocal = await storage.getSetting("delivery_time_local_default");
          const deliveryInternational = await storage.getSetting("delivery_time_international_default");

          if (existingProduct) {
            // Update existing product
            await storage.updateProduct(existingProduct.id, {
              name: smartProduct.наименование,
              sku: skuArray,
              descriptionShort: smartProduct.наименование,
              brandId: primaryBrand.id,
              categoryId,
              vehicleTypeId,
              deliveryTimeLocal: deliveryLocal?.value || '~3-5 дней',
              deliveryTimeInternational: deliveryInternational?.value || '~14-21 день',
            });
            productsUpdated++;
          } else {
            // Create new product with default prices
            await storage.createProduct({
              name: smartProduct.наименование,
              slug: `${slug}-${smartProduct.smart}`,
              smartArticle: smartProduct.smart,
              sku: skuArray,
              descriptionShort: smartProduct.наименование,
              brandId: primaryBrand.id,
              categoryId: categoryId || undefined,
              vehicleTypeId: vehicleTypeId || undefined,
              priceLocalRub: '0',
              priceInternationalRub: '0',
              inStock: false,
              quantityAvailable: 0,
              images: [],
              deliveryTimeLocal: deliveryLocal?.value || '~3-5 дней',
              deliveryTimeInternational: deliveryInternational?.value || '~14-21 день',
            });
            productsCreated++;
          }
        } catch (error) {
          console.error(`Error processing smart product ${smartProduct.smart}:`, error);
          productsSkipped++;
        }
      }

      res.json({
        success: true,
        brandsCreated,
        categoriesCreated,
        vehicleTypesCreated,
        productsCreated,
        productsUpdated,
        productsSkipped,
        totalSmartProducts: smartProducts.length,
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
