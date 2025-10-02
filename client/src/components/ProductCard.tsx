import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Check, Star } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

interface ProductCardProps {
  id: string;
  slug: string;
  name: string;
  brand: string;
  sku: string;
  priceCurrentRub: number;
  priceOldRub?: number;
  inStock: boolean;
  image?: string;
  onAddToCart?: (id: string) => void;
  dealType?: "hot" | "free-shipping" | null;
  rating?: number;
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
}: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleAddToCart = () => {
    onAddToCart?.(id);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  };

  const discount = priceOldRub ? Math.round((1 - priceCurrentRub / priceOldRub) * 100) : 0;

  return (
    <Card 
      className="overflow-hidden flex flex-col h-full bg-white hover:shadow-2xl transition-all duration-300 border border-gray-200 hover:border-red-200 transform hover:-translate-y-1" 
      data-testid={`card-product-${id}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative">
        {dealType === "hot" && (
          <div className="absolute top-2 left-2 z-10 bg-gradient-to-r from-green-500 to-green-600 text-white px-2 py-1 text-[10px] font-bold uppercase rounded-sm shadow-lg">
            🔥 HOT DEAL
          </div>
        )}
        {dealType === "free-shipping" && (
          <div className="absolute top-2 left-2 z-10 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-2 py-1 text-[10px] font-bold uppercase rounded-sm shadow-lg">
            📦 FREE SHIPPING
          </div>
        )}
        {discount > 0 && (
          <div className="absolute top-2 right-2 z-10 bg-gradient-to-r from-red-600 to-red-700 text-white px-2 py-1 text-[10px] font-bold rounded-full shadow-lg">
            -{discount}%
          </div>
        )}
        <Link href={`/parts/${slug}`} className="block aspect-[4/3] bg-gradient-to-br from-gray-50 to-gray-100 p-3 relative overflow-hidden">
          <div className={`absolute inset-0 bg-gradient-to-br from-red-500/5 to-transparent transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />
          {image ? (
            <img
              src={image}
              alt={name}
              className={`w-full h-full object-contain transition-transform duration-300 ${isHovered ? 'scale-110' : 'scale-100'}`}
              data-testid={`img-product-${id}`}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-4xl opacity-20">🛠️</div>
            </div>
          )}
        </Link>
      </div>

      <div className="p-3 flex flex-col gap-2 flex-1">
        <div className="flex-1">
          <Link href={`/parts/${slug}`}>
            <h3 className="font-semibold text-xs line-clamp-2 text-gray-900 hover:text-red-600 transition-colors min-h-8 leading-relaxed">
              {name}
            </h3>
          </Link>
          <div className="flex items-center justify-between mt-1">
            <div className="text-[10px] text-gray-500">
              {brand} • {sku}
            </div>
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`h-2.5 w-2.5 ${i < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-200 text-gray-200'}`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-gray-900" data-testid={`text-price-${id}`}>
              {priceCurrentRub.toLocaleString('ru-RU')} ₽
            </span>
            {priceOldRub && (
              <span className="text-xs text-gray-400 line-through">
                {priceOldRub.toLocaleString('ru-RU')} ₽
              </span>
            )}
          </div>

          <div className="text-[10px]">
            {inStock ? (
              <span className="text-green-600 font-semibold flex items-center gap-1">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                В наличии
              </span>
            ) : (
              <span className="text-gray-500">Под заказ 2-3 дня</span>
            )}
          </div>

          <Button
            variant={inStock ? "default" : "secondary"}
            size="sm"
            className={`w-full h-8 text-xs font-semibold ${inStock ? 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 shadow-md hover:shadow-lg transition-all' : ''}`}
            onClick={handleAddToCart}
            disabled={!inStock}
            data-testid={`button-add-to-cart-${id}`}
          >
            {justAdded ? (
              <>
                <Check className="h-3 w-3 mr-1" />
                Добавлено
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
    </Card>
  );
}