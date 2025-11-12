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
          <div className="absolute top-3 left-3 z-20 flex flex-col gap-2">
            {dealType === "hot" && (
              <Badge variant="destructive" className="text-xs font-medium">
                Горячее предложение
              </Badge>
            )}
            {dealType === "free-shipping" && (
              <Badge variant="default" className="text-xs font-medium">
                Бесплатная доставка
              </Badge>
            )}
          </div>
        )}

        {/* Image Section */}
        <div className="relative h-48 shrink-0 bg-muted/30 p-4 overflow-hidden rounded-t-lg">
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
        <div className="p-5 flex flex-col flex-1 gap-3">
          {/* Brand */}
          <div className="text-xs font-medium text-primary">
            {brand}
          </div>

          {/* Product Name */}
          <h3 className="font-semibold text-base line-clamp-2 text-foreground leading-snug min-h-[2.5rem]">
            {name}
          </h3>

          {/* SKU */}
          <div className="text-sm text-muted-foreground">
            Арт. {Array.isArray(sku) ? sku[0] : sku}
            {Array.isArray(sku) && sku.length > 1 && ` +${sku.length - 1}`}
          </div>

          {/* Compatible Models */}
          {compatibleModels && compatibleModels.length > 0 && (
            <div className="text-xs text-muted-foreground">
              Подходит: {compatibleModels.slice(0, 2).map(m => `${m.brandName} ${m.modelName}`).join(", ")}
              {compatibleModels.length > 2 && ` +${compatibleModels.length - 2}`}
            </div>
          )}

          {/* Spacer */}
          <div className="flex-1" />

          {/* Price & Stock Section */}
          <div className="pt-3 border-t border-border space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-baseline gap-1">
                <span className="text-xl font-semibold text-foreground" data-testid={`text-price-${id}`}>
                  {displayPrice.toLocaleString('ru-RU')} ₽
                </span>
              </div>

              {inStock ? (
                <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                  В наличии
                </span>
              ) : (
                <span className="text-xs text-muted-foreground">2-3 дня</span>
              )}
            </div>

            {/* Add to Cart Button */}
            <Button
              variant={inStock ? "default" : "secondary"}
              size="default"
              className="w-full"
              onClick={handleAddToCart}
              disabled={!inStock}
              data-testid={`button-add-to-cart-${id}`}
            >
              {justAdded ? (
                <>
                  <Check className="h-4 w-4 mr-2" />
                  В корзине
                </>
              ) : (
                <>
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  В корзину
                </>
              )}
            </Button>
          </div>
        </div>
      </Card>
    </Link>
  );
}
