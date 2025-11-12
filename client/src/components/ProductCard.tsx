import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Check } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import type { CompatibleModel } from "@shared/schema";

interface ProductCardProps {
  id: string;
  slug: string;
  name: string;
  brand: string;
  sku: string | string[];
  priceLocalRub: number;
  priceInternationalRub: number;
  inStock: boolean | null;
  image?: string;
  onAddToCart?: (id: string) => void;
  dealType?: "hot" | "free-shipping" | null;
  rating?: number | null;
  compatibleModels?: CompatibleModel[];
}

export default function ProductCard({
  id,
  slug,
  name,
  brand,
  sku,
  priceLocalRub,
  priceInternationalRub,
  inStock,
  image,
  onAddToCart,
  dealType = null,
  rating = 4.5,
  compatibleModels = [],
}: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    onAddToCart?.(id);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  };

  const displayPrice = (inStock ? priceLocalRub : priceInternationalRub) || priceInternationalRub || priceLocalRub || 0;

  return (
    <Link href={`/parts/${slug}`}>
      <Card
        className="group relative flex flex-col bg-card border transition-all duration-200 hover:shadow-lg h-full"
        data-testid={`card-product-${id}`}
      >
        {/* Badges */}
        {dealType && (
          <div className="absolute top-2 left-2 sm:top-3 sm:left-3 z-20 flex flex-col gap-1 sm:gap-2">
            {dealType === "hot" && (
              <Badge variant="destructive" className="text-[10px] sm:text-xs font-medium px-1.5 sm:px-2 py-0.5">
                <span className="hidden sm:inline">Горячее предложение</span>
                <span className="sm:hidden">Хит</span>
              </Badge>
            )}
            {dealType === "free-shipping" && (
              <Badge variant="default" className="text-[10px] sm:text-xs font-medium px-1.5 sm:px-2 py-0.5">
                <span className="hidden sm:inline">Бесплатная доставка</span>
                <span className="sm:hidden">Доставка 0₽</span>
              </Badge>
            )}
          </div>
        )}

        {/* Image Section */}
        <div className="relative h-40 sm:h-48 shrink-0 bg-muted/30 p-3 sm:p-4 overflow-hidden rounded-t-lg">
          {image ? (
            <img
              src={image}
              alt={name}
              className="w-full h-full object-contain transition-opacity duration-200 group-hover:opacity-90"
              data-testid={`img-product-${id}`}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-6xl opacity-10">⚙️</div>
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className="p-3 sm:p-4 lg:p-5 flex flex-col flex-1 gap-2 sm:gap-2.5 lg:gap-3">
          {/* Brand */}
          <div className="text-[10px] sm:text-xs font-medium text-primary">
            {brand}
          </div>

          {/* Product Name */}
          <h3 className="font-semibold text-sm sm:text-base line-clamp-2 text-foreground leading-snug min-h-[2rem] sm:min-h-[2.5rem]">
            {name}
          </h3>

          {/* SKU */}
          <div className="text-xs sm:text-sm text-muted-foreground">
            Арт. {Array.isArray(sku) ? sku[0] : sku}
            {Array.isArray(sku) && sku.length > 1 && ` +${sku.length - 1}`}
          </div>

          {/* Compatible Models */}
          {compatibleModels && compatibleModels.length > 0 && (
            <div className="text-[10px] sm:text-xs text-muted-foreground line-clamp-1">
              <span className="hidden sm:inline">Подходит: </span>
              {compatibleModels.slice(0, 1).map(m => `${m.brandName} ${m.modelName}`).join(", ")}
              {compatibleModels.length > 1 && ` +${compatibleModels.length - 1}`}
            </div>
          )}

          {/* Spacer */}
          <div className="flex-1" />

          {/* Price & Stock Section */}
          <div className="pt-2 sm:pt-3 border-t border-border space-y-2 sm:space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-baseline gap-1">
                <span className="text-base sm:text-lg lg:text-xl font-semibold text-foreground" data-testid={`text-price-${id}`}>
                  {displayPrice.toLocaleString('ru-RU')} ₽
                </span>
              </div>

              {inStock ? (
                <span className="text-[10px] sm:text-xs text-emerald-600 dark:text-emerald-400 font-medium whitespace-nowrap">
                  В наличии
                </span>
              ) : (
                <span className="text-[10px] sm:text-xs text-muted-foreground whitespace-nowrap">2-3 дня</span>
              )}
            </div>

            {/* Add to Cart Button */}
            <Button
              variant={inStock ? "default" : "secondary"}
              size="sm"
              className="w-full h-9 sm:h-10 text-xs sm:text-sm"
              onClick={handleAddToCart}
              disabled={!inStock}
              data-testid={`button-add-to-cart-${id}`}
            >
              {justAdded ? (
                <>
                  <Check className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">В корзине</span>
                  <span className="sm:hidden">Добавлено</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">В корзину</span>
                  <span className="sm:hidden">Купить</span>
                </>
              )}
            </Button>
          </div>
        </div>
      </Card>
    </Link>
  );
}
