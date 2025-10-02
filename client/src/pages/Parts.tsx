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
import { SlidersHorizontal } from "lucide-react";

export default function Parts() {
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedVehicleTypes, setSelectedVehicleTypes] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [inStock, setInStock] = useState(false);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  const mockProducts = [
    {
      id: "1",
      slug: "yamaha-filter-278003041",
      name: "Масляный фильтр для двигателя",
      brand: "Yamaha",
      sku: "278003041",
      priceCurrentRub: 1250,
      priceOldRub: 1500,
      inStock: true,
    },
    {
      id: "2",
      slug: "honda-brake-pad-45022",
      name: "Тормозные колодки задние",
      brand: "Honda",
      sku: "45022-K01-901",
      priceCurrentRub: 3200,
      inStock: true,
    },
    {
      id: "3",
      slug: "polaris-belt-3211",
      name: "Ремень вариатора усиленный",
      brand: "Polaris",
      sku: "3211154",
      priceCurrentRub: 5800,
      inStock: false,
    },
    {
      id: "4",
      slug: "sea-doo-impeller-267000636",
      name: "Импеллер Sea-Doo GTX",
      brand: "Sea-Doo",
      sku: "267000636",
      priceCurrentRub: 12500,
      priceOldRub: 14000,
      inStock: true,
    },
    {
      id: "5",
      slug: "kawasaki-spark-plug-92070",
      name: "Свеча зажигания (комплект 4 шт)",
      brand: "Kawasaki",
      sku: "92070-0055",
      priceCurrentRub: 890,
      inStock: true,
    },
    {
      id: "6",
      slug: "suzuki-air-filter-13780",
      name: "Воздушный фильтр",
      brand: "Suzuki",
      sku: "13780-77E00",
      priceCurrentRub: 2100,
      inStock: true,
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
      ]}
      vehicleTypes={[
        { value: "moto", label: "Мотоциклы", count: 234 },
        { value: "atv", label: "Квадроциклы", count: 189 },
        { value: "water", label: "Водная техника", count: 156 },
        { value: "auto", label: "Автомобили", count: 267 },
      ]}
      categories={[
        { value: "engine", label: "Двигатель", count: 123 },
        { value: "suspension", label: "Подвеска", count: 89 },
        { value: "electrical", label: "Электрика", count: 67 },
        { value: "body", label: "Кузов", count: 54 },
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
    <div className="min-h-screen flex flex-col bg-background">
      <Header cartItemCount={2} />

      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <div className="mb-6">
            <Breadcrumbs
              items={[
                { label: "Главная", href: "/" },
                { label: "Все запчасти" },
              ]}
            />
          </div>

          <div className="mb-6">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              onSearch={(val) => console.log("Search:", val)}
            />
          </div>

          <div className="flex gap-6">
            <aside className="hidden lg:block shrink-0">
              {filterSidebar}
            </aside>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
                <div className="flex items-center gap-2">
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
                  <h1 className="text-2xl font-bold">Все запчасти</h1>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Сортировка:</span>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-48" data-testid="select-sort">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="newest">Новые</SelectItem>
                      <SelectItem value="price-asc">Цена: по возрастанию</SelectItem>
                      <SelectItem value="price-desc">Цена: по убыванию</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {mockProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    {...product}
                    onAddToCart={(id) => console.log("Add to cart:", id)}
                  />
                ))}
              </div>

              <div className="mt-8 flex justify-center">
                <div className="text-sm text-muted-foreground">
                  Показано 6 из 483 товаров
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
