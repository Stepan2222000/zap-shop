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
  priceCurrentRub: number;
  priceOldRub?: number | null;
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
  priceCurrentRub,
  priceOldRub,
  inStock,
  image,
  onAddToCart,
  dealType = null,
  rating = 4.5,
  compatibleModels = [],
}: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    onAddToCart?.(id);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  };

  const discount = priceOldRub ? Math.round((1 - priceCurrentRub / priceOldRub) * 100) : 0;

  return (
    <Link href={`/parts/${slug}`}>
      <Card 
        className="group relative flex flex-col bg-card hover-elevate border border-border transition-all duration-300" 
        data-testid={`card-product-${id}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Badges */}
        <div className="absolute top-2 left-2 z-20 flex flex-col gap-1">
          {dealType === "hot" && (
            <Badge className="bg-gradient-to-r from-orange-500 to-red-600 text-white text-[9px] font-black uppercase shadow-lg">
              🔥 HOT
            </Badge>
          )}
          {dealType === "free-shipping" && (
            <Badge className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[9px] font-black uppercase shadow-lg">
              БЕСПЛАТНАЯ ДОСТАВКА
            </Badge>
          )}
        </div>

        {discount > 0 && (
          <div className="absolute top-2 right-2 z-20">
            <Badge className="bg-gradient-to-br from-red-500 to-red-700 text-white text-[10px] font-black shadow-lg">
              -{discount}%
            </Badge>
          </div>
        )}

        {/* Image Section */}
        <div className="relative h-[140px] shrink-0 bg-muted/30 p-3 overflow-hidden">
          {image ? (
            <img
              src={image}
              alt={name}
              className={`w-full h-full object-contain transition-all duration-500 ${isHovered ? 'scale-110' : 'scale-100'}`}
              data-testid={`img-product-${id}`}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-5xl opacity-10">⚙️</div>
            </div>
          )}
          
          {/* Quick view overlay on hover */}
          <div className={`absolute inset-0 bg-black/60 flex items-center justify-center transition-all duration-300 ${isHovered ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <Button
              size="sm"
              variant="secondary"
              className="text-xs font-bold shadow-lg"
              onClick={handleAddToCart}
              data-testid={`button-quick-add-${id}`}
            >
              <ShoppingCart className="h-3 w-3 mr-1" />
              Быстрая покупка
            </Button>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-3 flex flex-col flex-1 min-h-[200px]">
          <div className="flex-1">
            {/* Brand */}
            <div className="text-[9px] font-bold text-primary uppercase tracking-wider mb-1">
              {brand}
            </div>
            
            {/* Product Name */}
            <h3 className="font-semibold text-[11px] line-clamp-2 text-foreground group-hover:text-primary transition-colors leading-tight mb-1">
              {name}
            </h3>
            
            {/* SKU */}
            <div className="mb-2">
              <div className="text-[9px] text-muted-foreground font-medium line-clamp-1">
                Арт. {Array.isArray(sku) ? sku.join(", ") : sku}
              </div>
            </div>

            {/* Compatible Models */}
            {compatibleModels && compatibleModels.length > 0 && (
              <div className="mb-2">
                <div className="text-[8px] text-blue-600 dark:text-blue-400 font-medium">
                  Подходит: {compatibleModels.slice(0, 2).map(m => `${m.brandName} ${m.modelName}`).join(", ")}
                  {compatibleModels.length > 2 && ` +${compatibleModels.length - 2}`}
                </div>
              </div>
            )}
          </div>

          {/* Price & Stock Section */}
          <div className="pt-2 border-t border-border">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-baseline gap-1.5">
                <span className="text-base font-black text-foreground" data-testid={`text-price-${id}`}>
                  {priceCurrentRub.toLocaleString('ru-RU')} ₽
                </span>
                {priceOldRub && (
                  <span className="text-[10px] text-muted-foreground line-through">
                    {priceOldRub.toLocaleString('ru-RU')}
                  </span>
                )}
              </div>
              
              {inStock ? (
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-[9px] text-green-600 dark:text-green-400 font-bold">В наличии</span>
                </div>
              ) : (
                <span className="text-[9px] text-muted-foreground">2-3 дня</span>
              )}
            </div>

            {/* Add to Cart Button */}
            <Button
              variant={inStock ? "default" : "secondary"}
              size="sm"
              className={`w-full h-7 text-[10px] font-bold ${
                inStock 
                  ? 'bg-gradient-to-r from-primary to-primary/90 text-primary-foreground' 
                  : ''
              }`}
              onClick={handleAddToCart}
              disabled={!inStock}
              data-testid={`button-add-to-cart-${id}`}
            >
              {justAdded ? (
                <>
                  <Check className="h-3 w-3 mr-1 animate-bounce" />
                  В корзине
                </>
              ) : (
                <>
                  <ShoppingCart className="h-3 w-3 mr-1" />
                  В корзину
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Trending indicator */}
        {discount > 30 && (
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
        )}
      </Card>
    </Link>
  );
}