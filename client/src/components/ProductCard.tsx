import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Check } from "lucide-react";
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
}: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = () => {
    onAddToCart?.(id);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  };

  const discount = priceOldRub ? Math.round((1 - priceCurrentRub / priceOldRub) * 100) : 0;

  return (
    <Card className="overflow-hidden flex flex-col h-full bg-white hover:shadow-lg transition-shadow border" data-testid={`card-product-${id}`}>
      <div className="relative">
        {dealType === "hot" && (
          <div className="absolute top-2 left-2 z-10 bg-green-500 text-white px-2 py-1 text-xs font-bold uppercase">
            HOT DEAL
          </div>
        )}
        {dealType === "free-shipping" && (
          <div className="absolute top-2 left-2 z-10 bg-orange-500 text-white px-2 py-1 text-xs font-bold uppercase">
            FREE SHIPPING
          </div>
        )}
        {discount > 0 && (
          <div className="absolute top-2 right-2 z-10 bg-red-600 text-white px-2 py-1 text-xs font-bold">
            SAVE {discount}%
          </div>
        )}
        <Link href={`/parts/${slug}`} className="block aspect-square bg-white p-4">
          {image ? (
            <img
              src={image}
              alt={name}
              className="w-full h-full object-contain"
              data-testid={`img-product-${id}`}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-100">
              <span className="text-6xl text-gray-400">📦</span>
            </div>
          )}
        </Link>
      </div>

      <div className="p-4 flex flex-col gap-2 flex-1">
        <div className="flex-1">
          <Link href={`/parts/${slug}`}>
            <h3 className="font-medium text-sm line-clamp-2 text-gray-900 hover:text-red-600 transition-colors min-h-10">
              {name}
            </h3>
          </Link>
          <div className="text-xs text-gray-500 mt-1">
            {brand} • {sku}
          </div>
        </div>

        <div className="space-y-2 mt-2">
          <div className="flex items-center gap-2">
            {priceOldRub && (
              <span className="text-sm text-gray-400 line-through">
                {priceOldRub.toLocaleString('ru-RU')} ₽
              </span>
            )}
            <span className="text-xl font-bold text-gray-900" data-testid={`text-price-${id}`}>
              {priceCurrentRub.toLocaleString('ru-RU')} ₽
            </span>
          </div>

          <div className="text-xs">
            {inStock ? (
              <span className="text-green-600 font-medium">✓ В наличии</span>
            ) : (
              <span className="text-gray-500">Под заказ 2-3 дня</span>
            )}
          </div>

          <Button
            variant={inStock ? "default" : "secondary"}
            size="sm"
            className={`w-full ${inStock ? 'bg-red-600 hover:bg-red-700' : ''}`}
            onClick={handleAddToCart}
            disabled={!inStock}
            data-testid={`button-add-to-cart-${id}`}
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4 mr-1" />
                Добавлено
              </>
            ) : (
              <>
                <ShoppingCart className="h-4 w-4 mr-1" />
                В корзину
              </>
            )}
          </Button>
        </div>
      </div>
    </Card>
  );
}