import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import FilterSidebar from "@/components/FilterSidebar";
import ProductCard from "@/components/ProductCard";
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
  const [location] = useLocation();
  const { toast } = useToast();
  
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedVehicleTypes, setSelectedVehicleTypes] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [inStock, setInStock] = useState(false);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("relevance");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  // Fetch brands
  const { data: brandsData } = useQuery<Array<{ id: number; name: string; slug: string; productCount?: number }>>({
    queryKey: ["/api/brands"],
  });

  // Fetch categories
  const { data: categoriesData } = useQuery<Array<{ id: number; name: string; slug: string }>>({
    queryKey: ["/api/categories"],
  });

  // Fetch vehicle types
  const { data: vehicleTypesData } = useQuery<Array<{ id: number; name: string; slug: string }>>({
    queryKey: ["/api/vehicle-types"],
  });

  // Parse and apply URL parameters when location changes
  useEffect(() => {
    const urlParams = new URLSearchParams(location.split('?')[1] || '');
    const vehicleType = urlParams.get('vehicleType');
    
    if (vehicleType) {
      setSelectedVehicleTypes([vehicleType]);
    }
  }, [location, vehicleTypesData]);

  // Build query parameters for products API
  const buildQueryParams = () => {
    const params = new URLSearchParams();
    
    // Convert selected brand slugs to IDs
    if (selectedBrands.length > 0 && brandsData) {
      const brandIds = selectedBrands
        .map(slug => brandsData.find(b => b.slug === slug)?.id)
        .filter(id => id !== undefined);
      if (brandIds.length > 0) {
        params.append('brandId', brandIds[0].toString()); // API supports single brandId
      }
    }

    // Convert selected vehicle type slugs to IDs
    if (selectedVehicleTypes.length > 0 && vehicleTypesData) {
      const vehicleTypeIds = selectedVehicleTypes
        .map(slug => vehicleTypesData.find(vt => vt.id.toString() === slug)?.id)
        .filter(id => id !== undefined);
      if (vehicleTypeIds.length > 0) {
        params.append('vehicleTypeId', vehicleTypeIds[0].toString());
      }
    }

    // Convert selected category slugs to IDs
    if (selectedCategories.length > 0 && categoriesData) {
      const categoryIds = selectedCategories
        .map(slug => categoriesData.find(c => c.slug === slug)?.id)
        .filter(id => id !== undefined);
      if (categoryIds.length > 0) {
        params.append('categoryId', categoryIds[0].toString());
      }
    }

    if (minPrice) params.append('minPrice', minPrice);
    if (maxPrice) params.append('maxPrice', maxPrice);
    if (inStock) params.append('inStock', 'true');
    
    params.append('limit', itemsPerPage.toString());
    params.append('offset', ((currentPage - 1) * itemsPerPage).toString());

    return params.toString();
  };

  // Fetch products with filters
  const { data: productsResponse, isLoading } = useQuery<{ products: any[]; total: number }>({
    queryKey: ["/api/products", buildQueryParams()],
    queryFn: async () => {
      const params = buildQueryParams();
      const response = await fetch(`/api/products?${params}`);
      if (!response.ok) throw new Error('Failed to fetch products');
      return response.json();
    },
  });

  const products = productsResponse?.products || [];
  const totalProducts = productsResponse?.total || 0;
  const totalPages = Math.ceil(totalProducts / itemsPerPage);

  // Fetch cart count
  const { data: cartData } = useQuery<any[]>({
    queryKey: ["/api/cart"],
  });
  const cartItemCount = cartData?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  const addToCartMutation = useMutation({
    mutationFn: async (data: { productId: number; quantity: number }) =>
      apiRequest("POST", "/api/cart", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      toast({
        title: "Товар добавлен в корзину",
        description: "Товар успешно добавлен",
      });
    },
    onError: () => {
      toast({
        title: "Ошибка",
        description: "Не удалось добавить товар в корзину",
        variant: "destructive",
      });
    },
  });

  const handleAddToCart = (productId: string) => {
    addToCartMutation.mutate({
      productId: parseInt(productId),
      quantity: 1,
    });
  };

  const handleClearFilters = () => {
    setSelectedBrands([]);
    setSelectedVehicleTypes([]);
    setSelectedCategories([]);
    setInStock(false);
    setMinPrice("");
    setMaxPrice("");
    setCurrentPage(1);
  };

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedBrands, selectedVehicleTypes, selectedCategories, inStock, minPrice, maxPrice]);

  // Transform data for FilterSidebar
  const brandOptions = brandsData?.map(b => ({
    value: b.slug,
    label: b.name,
    count: b.productCount,
  })) || [];

  const vehicleTypeOptions = vehicleTypesData?.map(vt => ({
    value: vt.id.toString(),
    label: vt.name,
    count: undefined,
  })) || [];

  const categoryOptions = categoriesData?.map(c => ({
    value: c.slug,
    label: c.name,
    count: undefined,
  })) || [];

  const filterSidebar = (
    <FilterSidebar
      brands={brandOptions}
      vehicleTypes={vehicleTypeOptions}
      categories={categoryOptions}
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
    <div className="min-h-screen bg-background">
      <Header cartItemCount={cartItemCount} />

      <main>
        {/* Search Bar */}
        <div className="bg-card border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              onSearch={(val) => console.log("Search:", val)}
              placeholder="Введите артикул, название или бренд..."
            />
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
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
              <div className="bg-card border border-border rounded-lg p-3 sm:p-4 mb-4 sm:mb-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
                  <div className="flex items-center gap-3 sm:gap-4 flex-wrap w-full sm:w-auto">
                    <Sheet>
                      <SheetTrigger asChild>
                        <Button variant="outline" size="sm" className="lg:hidden" data-testid="button-open-filters">
                          <SlidersHorizontal className="h-4 w-4 mr-2" />
                          Фильтры
                        </Button>
                      </SheetTrigger>
                      <SheetContent side="left" className="w-80 overflow-y-auto z-[100]">
                        {filterSidebar}
                      </SheetContent>
                    </Sheet>

                    <div className="text-xs sm:text-sm">
                      <span className="text-muted-foreground">Найдено:</span>
                      <span className="font-bold text-foreground ml-1">
                        {totalProducts.toLocaleString('ru-RU')}
                        <span className="hidden sm:inline"> товара</span>
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
                    <div className="hidden md:flex items-center gap-1 bg-muted rounded-lg p-1">
                      <Button
                        variant={viewMode === "grid" ? "default" : "ghost"}
                        size="icon"
                        onClick={() => setViewMode("grid")}
                        className={`h-8 w-8 ${viewMode === "grid" ? "bg-primary text-primary-foreground" : ""}`}
                      >
                        <Grid3x3 className="h-4 w-4" />
                      </Button>
                      <Button
                        variant={viewMode === "list" ? "default" : "ghost"}
                        size="icon"
                        onClick={() => setViewMode("list")}
                        className={`h-8 w-8 ${viewMode === "list" ? "bg-primary text-primary-foreground" : ""}`}
                      >
                        <List className="h-4 w-4" />
                      </Button>
                    </div>

                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="w-full sm:w-48 h-9 text-xs sm:text-sm" data-testid="select-sort">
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
              {isLoading ? (
                <div className="text-center py-12">
                  <div className="inline-block animate-spin rounded-full h-10 w-10 sm:h-12 sm:w-12 border-b-2 border-primary"></div>
                  <p className="mt-4 text-sm sm:text-base text-muted-foreground">Загрузка товаров...</p>
                </div>
              ) : products.length === 0 ? (
                <div className="text-center py-12 bg-card border border-border rounded-lg">
                  <p className="text-sm sm:text-base text-muted-foreground">Товары не найдены</p>
                  <Button onClick={handleClearFilters} size="sm" className="mt-4">
                    Сбросить фильтры
                  </Button>
                </div>
              ) : (
                <div className={`grid ${viewMode === "grid" ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4" : "grid-cols-1"} gap-3 sm:gap-4`}>
                  {products.map((product: any) => (
                    <ProductCard
                      key={product.id}
                      {...product}
                      onAddToCart={handleAddToCart}
                    />
                  ))}
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-6 sm:mt-8 bg-card border border-border rounded-lg p-3 sm:p-4">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
                    <div className="text-xs sm:text-sm text-muted-foreground text-center sm:text-left">
                      <span className="hidden sm:inline">Показано </span>
                      <span className="font-semibold text-foreground">{((currentPage - 1) * itemsPerPage) + 1}-{Math.min(currentPage * itemsPerPage, totalProducts)}</span>
                      <span> из </span>
                      <span className="font-semibold text-foreground">{totalProducts.toLocaleString('ru-RU')}</span>
                      <span className="hidden sm:inline"> товаров</span>
                    </div>

                    <div className="flex items-center gap-1 flex-wrap justify-center">
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(currentPage - 1)}
                        className="h-8 px-2 sm:px-3"
                      >
                        <ChevronLeft className="h-3 w-3 sm:h-4 sm:w-4" />
                        <span className="hidden sm:inline ml-1">Назад</span>
                      </Button>

                      <div className="flex items-center gap-1">
                        {currentPage > 2 && (
                          <>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setCurrentPage(1)}
                              className="h-8 w-8 p-0 hidden sm:flex"
                            >
                              1
                            </Button>
                            {currentPage > 3 && <span className="px-1 sm:px-2 text-muted-foreground text-xs sm:text-sm hidden sm:inline">...</span>}
                          </>
                        )}

                        {currentPage > 1 && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setCurrentPage(currentPage - 1)}
                            className="h-8 w-8 p-0 hidden sm:flex"
                          >
                            {currentPage - 1}
                          </Button>
                        )}

                        <Button size="sm" className="bg-primary text-primary-foreground h-8 w-8 p-0">
                          {currentPage}
                        </Button>

                        {currentPage < totalPages && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setCurrentPage(currentPage + 1)}
                            className="h-8 w-8 p-0 hidden sm:flex"
                          >
                            {currentPage + 1}
                          </Button>
                        )}

                        {currentPage < totalPages - 1 && (
                          <>
                            {currentPage < totalPages - 2 && <span className="px-1 sm:px-2 text-muted-foreground text-xs sm:text-sm hidden sm:inline">...</span>}
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setCurrentPage(totalPages)}
                              className="h-8 w-8 p-0 hidden sm:flex"
                            >
                              {totalPages}
                            </Button>
                          </>
                        )}
                      </div>

                      <Button
                        variant="outline"
                        size="sm"
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(currentPage + 1)}
                        className="h-8 px-2 sm:px-3"
                      >
                        <span className="hidden sm:inline mr-1">Вперед</span>
                        <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
