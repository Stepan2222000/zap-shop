import { useState } from "react";
import Header from "@/components/Header";
import FilterSidebar from "@/components/FilterSidebar";
import ProductCard from "@/components/ProductCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import SearchBar from "@/components/SearchBar";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { SlidersHorizontal, Grid3x3, List, ChevronLeft, ChevronRight } from "lucide-react";

export default function Parts() {
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedVehicleTypes, setSelectedVehicleTypes] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [inStock, setInStock] = useState(false);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("relevance");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const mockProducts = [
    {
      id: "1",
      slug: "yamaha-filter-278003041",
      name: "Масляный фильтр Yamaha для двигателя YZF-R1 2015-2023",
      brand: "Yamaha",
      sku: "278003041",
      priceCurrentRub: 1250,
      priceOldRub: 1500,
      inStock: true,
      dealType: "hot" as const,
      rating: 4.8,
    },
    {
      id: "2",
      slug: "honda-brake-pad-45022",
      name: "Тормозные колодки Honda CBR задние оригинал",
      brand: "Honda",
      sku: "45022-K01",
      priceCurrentRub: 3200,
      inStock: true,
      dealType: "free-shipping" as const,
      rating: 4.5,
    },
    {
      id: "3",
      slug: "polaris-belt-3211",
      name: "Ремень вариатора Polaris RZR 1000 усиленный Kevlar",
      brand: "Polaris",
      sku: "3211154",
      priceCurrentRub: 5800,
      priceOldRub: 8900,
      inStock: false,
      dealType: null,
      rating: 4.9,
    },
    {
      id: "4",
      slug: "sea-doo-impeller-267000636",
      name: "Импеллер Sea-Doo GTX 260 оригинальный",
      brand: "Sea-Doo",
      sku: "267000636",
      priceCurrentRub: 12500,
      priceOldRub: 14000,
      inStock: true,
      dealType: "hot" as const,
      rating: 5.0,
    },
    {
      id: "5",
      slug: "kawasaki-spark-plug-92070",
      name: "Свечи зажигания Kawasaki NGK (комплект 4 шт)",
      brand: "Kawasaki",
      sku: "92070-0055",
      priceCurrentRub: 890,
      priceOldRub: 1200,
      inStock: true,
      dealType: null,
      rating: 4.6,
    },
    {
      id: "6",
      slug: "suzuki-air-filter-13780",
      name: "Воздушный фильтр Suzuki GSX-R K&N Performance",
      brand: "Suzuki",
      sku: "13780-77E00",
      priceCurrentRub: 2100,
      inStock: true,
      dealType: "free-shipping" as const,
      rating: 4.7,
    },
    {
      id: "7",
      slug: "can-am-clutch-kit",
      name: "Комплект сцепления Can-Am Outlander 1000 Heavy Duty",
      brand: "Can-Am",
      sku: "420685920",
      priceCurrentRub: 18900,
      priceOldRub: 22000,
      inStock: true,
      dealType: "hot" as const,
      rating: 4.9,
    },
    {
      id: "8",
      slug: "arctic-cat-track",
      name: "Гусеница Arctic Cat Bearcat 570 усиленная",
      brand: "Arctic Cat",
      sku: "0627-082",
      priceCurrentRub: 45000,
      priceOldRub: 52000,
      inStock: false,
      dealType: null,
      rating: 4.4,
    },
    {
      id: "9",
      slug: "yamaha-piston-kit",
      name: "Поршневая группа Yamaha YZ250F Vertex",
      brand: "Yamaha",
      sku: "YAM-250F-V",
      priceCurrentRub: 7800,
      priceOldRub: 9500,
      inStock: true,
      dealType: "hot" as const,
      rating: 4.8,
    },
    {
      id: "10",
      slug: "honda-chain-520",
      name: "Цепь привода Honda DID 520VX3 Gold усиленная",
      brand: "Honda",
      sku: "520VX3-120",
      priceCurrentRub: 4200,
      inStock: true,
      dealType: null,
      rating: 4.9,
    },
    {
      id: "11",
      slug: "sea-doo-spark-plug",
      name: "Свечи зажигания Sea-Doo Spark NGK оригинал",
      brand: "Sea-Doo",
      sku: "SD-NGK-01",
      priceCurrentRub: 650,
      priceOldRub: 850,
      inStock: true,
      dealType: "free-shipping" as const,
      rating: 4.7,
    },
    {
      id: "12",
      slug: "polaris-wheel-bearing",
      name: "Подшипник ступицы Polaris RZR All Balls Racing",
      brand: "Polaris",
      sku: "AB-25-1628",
      priceCurrentRub: 3400,
      inStock: true,
      dealType: null,
      rating: 4.6,
    },
  ];

  const handleClearFilters = () => {
    setSelectedBrands([]);
    setSelectedVehicleTypes([]);
    setSelectedCategories([]);
    setInStock(false);
    setMinPrice("");
    setMaxPrice("");
  };

  const filterSidebar = (
    <FilterSidebar
      brands={[
        { value: "yamaha", label: "Yamaha", count: 1256 },
        { value: "honda", label: "Honda", count: 1142 },
        { value: "polaris", label: "Polaris", count: 986 },
        { value: "sea-doo", label: "Sea-Doo", count: 872 },
        { value: "kawasaki", label: "Kawasaki", count: 764 },
        { value: "suzuki", label: "Suzuki", count: 643 },
        { value: "can-am", label: "Can-Am", count: 521 },
        { value: "arctic-cat", label: "Arctic Cat", count: 413 },
      ]}
      vehicleTypes={[
        { value: "moto", label: "Мотоциклы", count: 2341 },
        { value: "atv", label: "Квадроциклы", count: 1896 },
        { value: "water", label: "Водная техника", count: 1562 },
        { value: "snow", label: "Снегоходы", count: 982 },
        { value: "utv", label: "UTV/SxS", count: 873 },
      ]}
      categories={[
        { value: "engine", label: "Двигатель", count: 1234 },
        { value: "suspension", label: "Подвеска", count: 892 },
        { value: "electrical", label: "Электрика", count: 673 },
        { value: "body", label: "Кузов", count: 541 },
        { value: "brakes", label: "Тормоза", count: 482 },
        { value: "filters", label: "Фильтры", count: 423 },
        { value: "drivetrain", label: "Трансмиссия", count: 387 },
      ]}
      selectedBrands={selectedBrands}
      selectedVehicleTypes={selectedVehicleTypes}
      selectedCategories={selectedCategories}
      inStock={inStock}
      minPrice={minPrice}
      maxPrice={maxPrice}
      onBrandChange={(brand, checked) => {
        if (checked) {
          setSelectedBrands([...selectedBrands, brand]);
        } else {
          setSelectedBrands(selectedBrands.filter((b) => b !== brand));
        }
      }}
      onVehicleTypeChange={(type, checked) => {
        if (checked) {
          setSelectedVehicleTypes([...selectedVehicleTypes, type]);
        } else {
          setSelectedVehicleTypes(selectedVehicleTypes.filter((t) => t !== type));
        }
      }}
      onCategoryChange={(category, checked) => {
        if (checked) {
          setSelectedCategories([...selectedCategories, category]);
        } else {
          setSelectedCategories(selectedCategories.filter((c) => c !== category));
        }
      }}
      onInStockChange={setInStock}
      onMinPriceChange={setMinPrice}
      onMaxPriceChange={setMaxPrice}
      onClearAll={handleClearFilters}
    />
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header cartItemCount={2} />

      <main>
        {/* Breadcrumbs & Search Bar */}
        <div className="bg-white border-b shadow-sm">
          <div className="mx-auto max-w-7xl px-4 py-4">
            <Breadcrumbs
              items={[
                { label: "Главная", href: "/" },
                { label: "Каталог запчастей" },
              ]}
            />
            
            <div className="mt-4 max-w-3xl">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                onSearch={(val) => console.log("Search:", val)}
                placeholder="Введите артикул, название или бренд..."
              />
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-6">
          <div className="flex gap-6">
            {/* Filters Sidebar */}
            <aside className="hidden lg:block shrink-0 w-64">
              <div className="sticky top-20">
                {filterSidebar}
              </div>
            </aside>

            {/* Products Section */}
            <div className="flex-1 min-w-0">
              {/* Toolbar */}
              <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Sheet>
                      <SheetTrigger asChild>
                        <Button variant="outline" className="lg:hidden" data-testid="button-open-filters">
                          <SlidersHorizontal className="h-4 w-4 mr-2" />
                          Фильтры
                        </Button>
                      </SheetTrigger>
                      <SheetContent side="left" className="w-80 overflow-y-auto">
                        {filterSidebar}
                      </SheetContent>
                    </Sheet>
                    
                    <div className="text-sm">
                      <span className="text-gray-500">Найдено:</span>
                      <span className="font-bold text-gray-900 ml-1">48,362 товара</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="hidden md:flex items-center gap-1 bg-gray-100 rounded-lg p-1">
                      <Button
                        variant={viewMode === "grid" ? "default" : "ghost"}
                        size="icon"
                        onClick={() => setViewMode("grid")}
                        className={`h-8 w-8 ${viewMode === "grid" ? "bg-red-600 hover:bg-red-700 text-white shadow-md" : ""}`}
                      >
                        <Grid3x3 className="h-4 w-4" />
                      </Button>
                      <Button
                        variant={viewMode === "list" ? "default" : "ghost"}
                        size="icon"
                        onClick={() => setViewMode("list")}
                        className={`h-8 w-8 ${viewMode === "list" ? "bg-red-600 hover:bg-red-700 text-white shadow-md" : ""}`}
                      >
                        <List className="h-4 w-4" />
                      </Button>
                    </div>

                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="w-48 bg-white" data-testid="select-sort">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="relevance">По популярности</SelectItem>
                        <SelectItem value="newest">Новинки</SelectItem>
                        <SelectItem value="price-asc">Сначала дешевые</SelectItem>
                        <SelectItem value="price-desc">Сначала дорогие</SelectItem>
                        <SelectItem value="discount">Максимальная скидка</SelectItem>
                        <SelectItem value="rating">По рейтингу</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Products Grid */}
              <div className={`grid ${viewMode === "grid" ? "grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5" : "grid-cols-1"} gap-4`}>
                {mockProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    {...product}
                    onAddToCart={(id) => console.log("Add to cart:", id)}
                  />
                ))}
              </div>

              {/* Pagination */}
              <div className="mt-8 bg-white rounded-lg shadow-sm p-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600">
                    Показано <span className="font-semibold">1-12</span> из <span className="font-semibold">48,362</span> товаров
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Button variant="outline" disabled size="sm">
                      <ChevronLeft className="h-4 w-4" />
                      Назад
                    </Button>
                    
                    <div className="flex items-center gap-1">
                      <Button size="sm" className="bg-red-600 text-white hover:bg-red-700">1</Button>
                      <Button variant="outline" size="sm">2</Button>
                      <Button variant="outline" size="sm">3</Button>
                      <span className="px-2 text-gray-500">...</span>
                      <Button variant="outline" size="sm">2,342</Button>
                    </div>
                    
                    <Button variant="outline" size="sm">
                      Вперед
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}