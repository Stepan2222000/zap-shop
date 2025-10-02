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
import { SlidersHorizontal, Grid3x3, List } from "lucide-react";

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
      name: "Масляный фильтр Yamaha для двигателя YZF-R1",
      brand: "Yamaha",
      sku: "278003041",
      priceCurrentRub: 1250,
      priceOldRub: 1500,
      inStock: true,
      dealType: "hot" as const,
    },
    {
      id: "2",
      slug: "honda-brake-pad-45022",
      name: "Тормозные колодки Honda CBR задние",
      brand: "Honda",
      sku: "45022-K01-901",
      priceCurrentRub: 3200,
      inStock: true,
      dealType: "free-shipping" as const,
    },
    {
      id: "3",
      slug: "polaris-belt-3211",
      name: "Ремень вариатора Polaris RZR усиленный",
      brand: "Polaris",
      sku: "3211154",
      priceCurrentRub: 5800,
      inStock: false,
      dealType: null,
    },
    {
      id: "4",
      slug: "sea-doo-impeller-267000636",
      name: "Импеллер Sea-Doo GTX 260",
      brand: "Sea-Doo",
      sku: "267000636",
      priceCurrentRub: 12500,
      priceOldRub: 14000,
      inStock: true,
      dealType: "hot" as const,
    },
    {
      id: "5",
      slug: "kawasaki-spark-plug-92070",
      name: "Свечи зажигания Kawasaki (комплект 4 шт)",
      brand: "Kawasaki",
      sku: "92070-0055",
      priceCurrentRub: 890,
      inStock: true,
      dealType: null,
    },
    {
      id: "6",
      slug: "suzuki-air-filter-13780",
      name: "Воздушный фильтр Suzuki GSX-R",
      brand: "Suzuki",
      sku: "13780-77E00",
      priceCurrentRub: 2100,
      inStock: true,
      dealType: "free-shipping" as const,
    },
    {
      id: "7",
      slug: "can-am-clutch-kit",
      name: "Комплект сцепления Can-Am Outlander",
      brand: "Can-Am",
      sku: "420685920",
      priceCurrentRub: 18900,
      priceOldRub: 22000,
      inStock: true,
      dealType: "hot" as const,
    },
    {
      id: "8",
      slug: "arctic-cat-track",
      name: "Гусеница Arctic Cat Bearcat",
      brand: "Arctic Cat",
      sku: "0627-082",
      priceCurrentRub: 45000,
      inStock: false,
      dealType: null,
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
        { value: "yamaha", label: "Yamaha", count: 156 },
        { value: "honda", label: "Honda", count: 142 },
        { value: "polaris", label: "Polaris", count: 98 },
        { value: "sea-doo", label: "Sea-Doo", count: 87 },
        { value: "kawasaki", label: "Kawasaki", count: 76 },
        { value: "suzuki", label: "Suzuki", count: 64 },
        { value: "can-am", label: "Can-Am", count: 52 },
        { value: "arctic-cat", label: "Arctic Cat", count: 41 },
      ]}
      vehicleTypes={[
        { value: "moto", label: "Мотоциклы", count: 234 },
        { value: "atv", label: "Квадроциклы", count: 189 },
        { value: "water", label: "Водная техника", count: 156 },
        { value: "snow", label: "Снегоходы", count: 98 },
        { value: "utv", label: "UTV/SxS", count: 87 },
      ]}
      categories={[
        { value: "engine", label: "Двигатель", count: 123 },
        { value: "suspension", label: "Подвеска", count: 89 },
        { value: "electrical", label: "Электрика", count: 67 },
        { value: "body", label: "Кузов", count: 54 },
        { value: "brakes", label: "Тормоза", count: 48 },
        { value: "filters", label: "Фильтры", count: 42 },
        { value: "drivetrain", label: "Трансмиссия", count: 38 },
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
    <div className="min-h-screen bg-gray-50">
      <Header cartItemCount={2} />

      <main className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <Breadcrumbs
            items={[
              { label: "Главная", href: "/" },
              { label: "Все запчасти" },
            ]}
          />
        </div>

        {/* Search Bar Section */}
        <div className="bg-gray-100 border-y">
          <div className="mx-auto max-w-7xl px-4 py-4">
            <div className="max-w-3xl">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                onSearch={(val) => console.log("Search:", val)}
              />
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 py-6">
          <div className="flex gap-6">
            {/* Filters Sidebar */}
            <aside className="hidden lg:block shrink-0">
              {filterSidebar}
            </aside>

            {/* Products Section */}
            <div className="flex-1 min-w-0">
              {/* Toolbar */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b">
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
                  
                  <span className="text-sm text-gray-600">
                    Показано <strong>1-8</strong> из <strong>483</strong> результатов
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="hidden md:flex items-center gap-1">
                    <Button
                      variant={viewMode === "grid" ? "default" : "outline"}
                      size="icon"
                      onClick={() => setViewMode("grid")}
                      className={viewMode === "grid" ? "bg-red-600 hover:bg-red-700" : ""}
                    >
                      <Grid3x3 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant={viewMode === "list" ? "default" : "outline"}
                      size="icon"
                      onClick={() => setViewMode("list")}
                      className={viewMode === "list" ? "bg-red-600 hover:bg-red-700" : ""}
                    >
                      <List className="h-4 w-4" />
                    </Button>
                  </div>

                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-48" data-testid="select-sort">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="relevance">По релевантности</SelectItem>
                      <SelectItem value="newest">Новинки</SelectItem>
                      <SelectItem value="price-asc">Цена: по возрастанию</SelectItem>
                      <SelectItem value="price-desc">Цена: по убыванию</SelectItem>
                      <SelectItem value="discount">По размеру скидки</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Products Grid */}
              <div className={`grid ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-4" : "grid-cols-1"} gap-4`}>
                {mockProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    {...product}
                    onAddToCart={(id) => console.log("Add to cart:", id)}
                  />
                ))}
              </div>

              {/* Pagination */}
              <div className="mt-8 flex justify-center items-center gap-2">
                <Button variant="outline" disabled>Предыдущая</Button>
                <Button variant="outline" className="bg-red-600 text-white hover:bg-red-700">1</Button>
                <Button variant="outline">2</Button>
                <Button variant="outline">3</Button>
                <span className="px-2">...</span>
                <Button variant="outline">61</Button>
                <Button variant="outline">Следующая</Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}