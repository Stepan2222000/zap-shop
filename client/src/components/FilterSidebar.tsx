import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { X } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

interface FilterSidebarProps {
  brands?: FilterOption[];
  vehicleTypes?: FilterOption[];
  categories?: FilterOption[];
  selectedBrands?: string[];
  selectedVehicleTypes?: string[];
  selectedCategories?: string[];
  inStock?: boolean;
  minPrice?: string;
  maxPrice?: string;
  onBrandChange?: (brand: string, checked: boolean) => void;
  onVehicleTypeChange?: (type: string, checked: boolean) => void;
  onCategoryChange?: (category: string, checked: boolean) => void;
  onInStockChange?: (checked: boolean) => void;
  onMinPriceChange?: (value: string) => void;
  onMaxPriceChange?: (value: string) => void;
  onClearAll?: () => void;
}

export default function FilterSidebar({
  brands = [],
  vehicleTypes = [],
  categories = [],
  selectedBrands = [],
  selectedVehicleTypes = [],
  selectedCategories = [],
  inStock = false,
  minPrice = "",
  maxPrice = "",
  onBrandChange,
  onVehicleTypeChange,
  onCategoryChange,
  onInStockChange,
  onMinPriceChange,
  onMaxPriceChange,
  onClearAll,
}: FilterSidebarProps) {
  const hasActiveFilters =
    selectedBrands.length > 0 ||
    selectedVehicleTypes.length > 0 ||
    selectedCategories.length > 0 ||
    inStock ||
    minPrice ||
    maxPrice;

  return (
    <div className="w-full md:w-72 space-y-4" data-testid="filter-sidebar">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Фильтры</h2>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearAll}
            data-testid="button-clear-filters"
          >
            <X className="h-4 w-4 mr-1" />
            Сбросить
          </Button>
        )}
      </div>

      <Separator />

      <Accordion type="multiple" defaultValue={["brand", "vehicle", "category", "price", "stock"]} className="w-full">
        {brands.length > 0 && (
          <AccordionItem value="brand">
            <AccordionTrigger className="text-sm font-medium">Бренд</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2">
                {brands.map((brand) => (
                  <div key={brand.value} className="flex items-center space-x-2">
                    <Checkbox
                      id={`brand-${brand.value}`}
                      checked={selectedBrands.includes(brand.value)}
                      onCheckedChange={(checked) =>
                        onBrandChange?.(brand.value, checked as boolean)
                      }
                      data-testid={`checkbox-brand-${brand.value}`}
                    />
                    <Label
                      htmlFor={`brand-${brand.value}`}
                      className="text-sm font-normal cursor-pointer flex-1"
                    >
                      {brand.label}
                      {brand.count !== undefined && (
                        <span className="text-muted-foreground ml-1">({brand.count})</span>
                      )}
                    </Label>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        )}

        {vehicleTypes.length > 0 && (
          <AccordionItem value="vehicle">
            <AccordionTrigger className="text-sm font-medium">Тип техники</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2">
                {vehicleTypes.map((type) => (
                  <div key={type.value} className="flex items-center space-x-2">
                    <Checkbox
                      id={`vehicle-${type.value}`}
                      checked={selectedVehicleTypes.includes(type.value)}
                      onCheckedChange={(checked) =>
                        onVehicleTypeChange?.(type.value, checked as boolean)
                      }
                      data-testid={`checkbox-vehicle-${type.value}`}
                    />
                    <Label
                      htmlFor={`vehicle-${type.value}`}
                      className="text-sm font-normal cursor-pointer flex-1"
                    >
                      {type.label}
                      {type.count !== undefined && (
                        <span className="text-muted-foreground ml-1">({type.count})</span>
                      )}
                    </Label>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        )}

        {categories.length > 0 && (
          <AccordionItem value="category">
            <AccordionTrigger className="text-sm font-medium">Категория</AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2">
                {categories.map((category) => (
                  <div key={category.value} className="flex items-center space-x-2">
                    <Checkbox
                      id={`category-${category.value}`}
                      checked={selectedCategories.includes(category.value)}
                      onCheckedChange={(checked) =>
                        onCategoryChange?.(category.value, checked as boolean)
                      }
                      data-testid={`checkbox-category-${category.value}`}
                    />
                    <Label
                      htmlFor={`category-${category.value}`}
                      className="text-sm font-normal cursor-pointer flex-1"
                    >
                      {category.label}
                      {category.count !== undefined && (
                        <span className="text-muted-foreground ml-1">({category.count})</span>
                      )}
                    </Label>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        )}

        <AccordionItem value="price">
          <AccordionTrigger className="text-sm font-medium">Цена (₽)</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              <Input
                type="number"
                placeholder="От"
                value={minPrice}
                onChange={(e) => onMinPriceChange?.(e.target.value)}
                data-testid="input-min-price"
              />
              <Input
                type="number"
                placeholder="До"
                value={maxPrice}
                onChange={(e) => onMaxPriceChange?.(e.target.value)}
                data-testid="input-max-price"
              />
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="stock">
          <AccordionTrigger className="text-sm font-medium">Наличие</AccordionTrigger>
          <AccordionContent>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="in-stock"
                checked={inStock}
                onCheckedChange={(checked) => onInStockChange?.(checked as boolean)}
                data-testid="checkbox-in-stock"
              />
              <Label htmlFor="in-stock" className="text-sm font-normal cursor-pointer">
                Только в наличии
              </Label>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
