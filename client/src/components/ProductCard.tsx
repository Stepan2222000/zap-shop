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
        className="group relative overflow-hidden h-[340px] bg-white hover:shadow-2xl transition-all duration-500 border-0 shadow-md hover:-translate-y-2" 
        data-testid={`card-product-${id}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Premium gradient overlay */}
        <div className={`absolute inset-0 bg-gradient-to-br from-red-600/0 via-transparent to-black/0 opacity-0 group-hover:opacity-5 transition-opacity duration-700 z-10 pointer-events-none`} />
        
        {/* Badges */}
        <div className="absolute top-2 left-2 z-20 flex flex-col gap-1">
          {dealType === "hot" && (
            <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-2 py-0.5 text-[9px] font-black uppercase rounded-full shadow-lg animate-pulse">
              🔥 HOT
            </div>
          )}
          {dealType === "free-shipping" && (
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-2 py-0.5 text-[9px] font-black uppercase rounded-full shadow-lg">
              БЕСПЛАТНАЯ ДОСТАВКА
            </div>
          )}
        </div>

        {discount > 0 && (
          <div className="absolute top-2 right-2 z-20">
            <div className="relative">
              <div className="absolute inset-0 bg-red-600 rounded-full blur-md opacity-60 animate-pulse" />
              <div className="relative bg-gradient-to-br from-red-500 to-red-700 text-white px-2 py-1 text-[10px] font-black rounded-full shadow-lg">
                -{discount}%
              </div>
            </div>
          </div>
        )}

        {/* Image Section */}
        <div className="relative h-[140px] bg-gradient-to-br from-gray-50 to-white p-3 overflow-hidden">
          {image ? (
            <img
              src={image}
              alt={name}
              className={`w-full h-full object-contain transition-all duration-700 ${isHovered ? 'scale-125 rotate-3' : 'scale-100'}`}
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
              className="bg-white/90 hover:bg-white text-xs font-bold shadow-lg transform transition-all duration-300"
              onClick={handleAddToCart}
              data-testid={`button-quick-add-${id}`}
            >
              <ShoppingCart className="h-3 w-3 mr-1" />
              Быстрая покупка
            </Button>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-3 flex flex-col h-[200px]">
          <div className="flex-1">
            {/* Brand */}
            <div className="text-[9px] font-bold text-red-600 uppercase tracking-wider mb-1">
              {brand}
            </div>
            
            {/* Product Name */}
            <h3 className="font-semibold text-[11px] line-clamp-2 text-gray-900 group-hover:text-red-600 transition-colors leading-tight mb-1">
              {name}
            </h3>
            
            {/* SKU */}
            <div className="mb-2">
              <div className="text-[9px] text-gray-500 font-medium line-clamp-1">
                Арт. {Array.isArray(sku) ? sku.join(", ") : sku}
              </div>
            </div>

            {/* Compatible Models */}
            {compatibleModels && compatibleModels.length > 0 && (
              <div className="mb-2">
                <div className="text-[8px] text-blue-600 font-medium">
                  Подходит: {compatibleModels.slice(0, 2).map(m => `${m.brandName} ${m.modelName}`).join(", ")}
                  {compatibleModels.length > 2 && ` +${compatibleModels.length - 2}`}
                </div>
              </div>
            )}
          </div>

          {/* Price & Stock Section */}
          <div className="pt-2 border-t border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-baseline gap-1.5">
                <span className="text-base font-black text-gray-900" data-testid={`text-price-${id}`}>
                  {priceCurrentRub.toLocaleString('ru-RU')} ₽
                </span>
                {priceOldRub && (
                  <span className="text-[10px] text-gray-400 line-through">
                    {priceOldRub.toLocaleString('ru-RU')}
                  </span>
                )}
              </div>
              
              {inStock ? (
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-[9px] text-green-600 font-bold">В наличии</span>
                </div>
              ) : (
                <span className="text-[9px] text-gray-500">2-3 дня</span>
              )}
            </div>

            {/* Add to Cart Button */}
            <Button
              variant={inStock ? "default" : "secondary"}
              size="sm"
              className={`w-full h-7 text-[10px] font-bold ${
                inStock 
                  ? 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 shadow-md hover:shadow-xl transition-all duration-300 text-white' 
                  : 'bg-gray-100 hover:bg-gray-200'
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
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-50 animate-pulse" />
        )}
      </Card>
    </Link>
  );
}