import { db } from "./db";
import { brands, categories, vehicleTypes, products, compatibleModels, cartItems } from "@shared/schema";

async function seed() {
  console.log("🌱 Starting database seed...");

  // Clear existing data (order matters due to foreign keys)
  await db.delete(cartItems);
  await db.delete(compatibleModels);
  await db.delete(products);
  await db.delete(brands);
  await db.delete(categories);
  await db.delete(vehicleTypes);

  // Insert brands
  const brandData = [
    { name: "Yamaha", slug: "yamaha" },
    { name: "Honda", slug: "honda" },
    { name: "Sea-Doo", slug: "sea-doo" },
    { name: "Polaris", slug: "polaris" },
    { name: "Kawasaki", slug: "kawasaki" },
    { name: "Suzuki", slug: "suzuki" },
    { name: "Can-Am", slug: "can-am" },
    { name: "Arctic Cat", slug: "arctic-cat" },
  ];
  
  const insertedBrands = await db.insert(brands).values(brandData).returning();
  console.log(`✅ Inserted ${insertedBrands.length} brands`);

  // Insert categories
  const categoryData = [
    { name: "Фильтры", slug: "filtry" },
    { name: "Масла", slug: "masla" },
    { name: "Тормоза", slug: "tormoza" },
    { name: "Ремни", slug: "remni" },
    { name: "Цепи", slug: "tsepi" },
    { name: "Свечи", slug: "svechi" },
  ];
  
  const insertedCategories = await db.insert(categories).values(categoryData).returning();
  console.log(`✅ Inserted ${insertedCategories.length} categories`);

  // Insert vehicle types
  const vehicleTypeData = [
    { name: "Мотоциклы", slug: "moto" },
    { name: "Квадроциклы", slug: "atv" },
    { name: "Водная техника", slug: "water" },
    { name: "Снегоходы", slug: "snow" },
  ];
  
  const insertedVehicleTypes = await db.insert(vehicleTypes).values(vehicleTypeData).returning();
  console.log(`✅ Inserted ${insertedVehicleTypes.length} vehicle types`);

  // Insert products
  const productsData = [
    {
      slug: "yamaha-filter-278003041",
      name: "Масляный фильтр Yamaha для двигателя YZF-R1 2015-2023",
      brandId: insertedBrands[0].id,
      sku: ["278003041"],
      descriptionShort: "Оригинальный масляный фильтр Yamaha для 4-тактных двигателей. Обеспечивает надежную фильтрацию масла и защиту двигателя.",
      priceLocalRub: "1250.00",
      priceInternationalRub: "1500.00",
      inStock: true,
      quantityAvailable: 24,
      categoryId: insertedCategories[0].id,
      vehicleTypeId: insertedVehicleTypes[0].id,
      dealType: "hot",
      rating: "4.8",
    },
    {
      slug: "honda-brake-pad-45022",
      name: "Тормозные колодки Honda CBR задние оригинал",
      brandId: insertedBrands[1].id,
      sku: ["45022-K01"],
      descriptionShort: "Оригинальные тормозные колодки Honda для спортбайков серии CBR. Высокая эффективность торможения.",
      priceLocalRub: "3200.00",
      priceInternationalRub: "3200.00",
      inStock: true,
      quantityAvailable: 15,
      categoryId: insertedCategories[2].id,
      vehicleTypeId: insertedVehicleTypes[0].id,
      dealType: "free-shipping",
      rating: "4.5",
    },
    {
      slug: "polaris-belt-3211",
      name: "Ремень вариатора Polaris RZR 1000 усиленный Kevlar",
      brandId: insertedBrands[3].id,
      sku: ["3211154"],
      descriptionShort: "Усиленный ремень вариатора с кевларовыми нитями. Увеличенный срок службы и надежность.",
      priceLocalRub: "5800.00",
      priceInternationalRub: "8900.00",
      inStock: true,
      quantityAvailable: 8,
      categoryId: insertedCategories[3].id,
      vehicleTypeId: insertedVehicleTypes[1].id,
      rating: "4.9",
    },
    {
      slug: "sea-doo-impeller",
      name: "Импеллер Sea-Doo GTX 260 оригинальный",
      brandId: insertedBrands[2].id,
      sku: ["267000636"],
      descriptionShort: "Оригинальный импеллер для гидроцикла Sea-Doo GTX 260. Максимальная производительность.",
      priceLocalRub: "12500.00",
      priceInternationalRub: "14000.00",
      inStock: true,
      quantityAvailable: 5,
      vehicleTypeId: insertedVehicleTypes[2].id,
      dealType: "hot",
      rating: "5.0",
    },
    {
      slug: "kawasaki-chain",
      name: "Цепь привода Kawasaki DID 520VX3 усиленная",
      brandId: insertedBrands[4].id,
      sku: ["520VX3-120"],
      descriptionShort: "Усиленная приводная цепь DID для мотоциклов Kawasaki. 120 звеньев.",
      priceLocalRub: "4200.00",
      priceInternationalRub: "5500.00",
      inStock: true,
      quantityAvailable: 12,
      categoryId: insertedCategories[4].id,
      vehicleTypeId: insertedVehicleTypes[0].id,
      dealType: "free-shipping",
      rating: "4.7",
    },
  ];

  const insertedProducts = await db.insert(products).values(productsData).returning();
  console.log(`✅ Inserted ${insertedProducts.length} products`);

  // Insert compatible models for products
  const compatibleModelsData = [
    // Yamaha filter (product 0)
    { productId: insertedProducts[0].id, brandName: "Yamaha", modelName: "YZF-R1", years: "2015-2023" },
    { productId: insertedProducts[0].id, brandName: "Yamaha", modelName: "YZF-R6", years: "2017-2023" },
    { productId: insertedProducts[0].id, brandName: "Yamaha", modelName: "MT-09", years: "2014-2023" },
    { productId: insertedProducts[0].id, brandName: "Yamaha", modelName: "FZ-09", years: "2014-2017" },
    { productId: insertedProducts[0].id, brandName: "Yamaha", modelName: "MT-10", years: "2016-2023" },
    { productId: insertedProducts[0].id, brandName: "Yamaha", modelName: "XSR900", years: "2016-2023" },
    { productId: insertedProducts[0].id, brandName: "Yamaha", modelName: "Tracer 900", years: "2018-2023" },
    { productId: insertedProducts[0].id, brandName: "Yamaha", modelName: "Niken", years: "2019-2023" },
    
    // Honda brake pads (product 1)
    { productId: insertedProducts[1].id, brandName: "Honda", modelName: "CBR1000RR", years: "2017-2023" },
    { productId: insertedProducts[1].id, brandName: "Honda", modelName: "CBR600RR", years: "2013-2023" },
    { productId: insertedProducts[1].id, brandName: "Honda", modelName: "CB1000R", years: "2018-2023" },
    
    // Polaris belt (product 2)
    { productId: insertedProducts[2].id, brandName: "Polaris", modelName: "RZR 1000", years: "2014-2023" },
    { productId: insertedProducts[2].id, brandName: "Polaris", modelName: "RZR 900", years: "2015-2023" },
    { productId: insertedProducts[2].id, brandName: "Polaris", modelName: "Sportsman 850", years: "2017-2023" },
    
    // Sea-Doo impeller (product 3)
    { productId: insertedProducts[3].id, brandName: "Sea-Doo", modelName: "GTX 260", years: "2018-2023" },
    { productId: insertedProducts[3].id, brandName: "Sea-Doo", modelName: "GTX 300", years: "2019-2023" },
    { productId: insertedProducts[3].id, brandName: "Sea-Doo", modelName: "RXP-X 300", years: "2020-2023" },
    
    // Kawasaki chain (product 4)
    { productId: insertedProducts[4].id, brandName: "Kawasaki", modelName: "Ninja ZX-10R", years: "2016-2023" },
    { productId: insertedProducts[4].id, brandName: "Kawasaki", modelName: "Ninja ZX-6R", years: "2013-2023" },
    { productId: insertedProducts[4].id, brandName: "Kawasaki", modelName: "Z900", years: "2017-2023" },
  ];

  await db.insert(compatibleModels).values(compatibleModelsData);
  console.log(`✅ Inserted compatible models for ${insertedProducts.length} products`);

  // Update brand product counts
  for (const brand of insertedBrands) {
    const count = await db.select().from(products).where(eq(products.brandId, brand.id));
    await db.update(brands).set({ productCount: count.length }).where(eq(brands.id, brand.id));
  }
  console.log(`✅ Updated brand product counts`);

  console.log("🎉 Database seeded successfully!");
}

// Import eq for queries
import { eq } from "drizzle-orm";

seed().catch((error) => {
  console.error("❌ Seed failed:", error);
  process.exit(1);
});
