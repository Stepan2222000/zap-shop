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
}: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = () => {
    onAddToCart?.(id);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  };

  return (
    <Card className="overflow-hidden flex flex-col h-full" data-testid={`card-product-${id}`}>
      <Link href={`/parts/${slug}`} className="relative block aspect-square bg-muted">
        <Badge
          className="absolute top-2 left-2 z-10"
          variant={inStock ? "default" : "secondary"}
          data-testid={`badge-stock-${id}`}
        >
          {inStock ? "В наличии" : "Под заказ"}
        </Badge>
        {image ? (
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover"
            data-testid={`img-product-${id}`}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-4xl text-muted-foreground">📦</span>
          </div>
        )}
      </Link>

      <div className="p-4 flex flex-col gap-2 flex-1">
        <div className="flex-1">
          <div className="text-xs text-muted-foreground uppercase mb-1">{brand}</div>
          <Link href={`/parts/${slug}`}>
            <h3 className="font-semibold text-sm line-clamp-2 hover-elevate px-2 py-1 rounded-md -mx-2">
              {name}
            </h3>
          </Link>
          <p className="text-xs font-mono text-muted-foreground mt-1">SKU: {sku}</p>
        </div>

        <div className="space-y-2">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-foreground" data-testid={`text-price-${id}`}>
              {priceCurrentRub.toLocaleString('ru-RU')} ₽
            </span>
            {priceOldRub && (
              <span className="text-sm text-muted-foreground line-through">
                {priceOldRub.toLocaleString('ru-RU')} ₽
              </span>
            )}
          </div>

          <Button
            variant="default"
            size="default"
            className="w-full"
            onClick={handleAddToCart}
            disabled={!inStock}
            data-testid={`button-add-to-cart-${id}`}
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4 mr-2" />
                Добавлено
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
  );
}
