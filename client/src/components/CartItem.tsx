import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X, Minus, Plus } from "lucide-react";
import { Link } from "wouter";

interface CartItemProps {
  id: string;
  slug: string;
  name: string;
  brand: string;
  sku: string;
  priceRub: number;
  quantity: number;
  image?: string;
  onQuantityChange?: (id: string, quantity: number) => void;
  onRemove?: (id: string) => void;
}

export default function CartItem({
  id,
  slug,
  name,
  brand,
  sku,
  priceRub,
  quantity,
  image,
  onQuantityChange,
  onRemove,
}: CartItemProps) {
  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity > 0 && newQuantity <= 99) {
      onQuantityChange?.(id, newQuantity);
    }
  };

  const subtotal = priceRub * quantity;

  return (
    <div
      className="flex gap-4 p-4 border rounded-md bg-card"
      data-testid={`cart-item-${id}`}
    >
      <Link href={`/parts/${slug}`} className="shrink-0">
        <div className="w-20 h-20 bg-muted rounded-md overflow-hidden">
          {image ? (
            <img
              src={image}
              alt={name}
              className="w-full h-full object-cover"
              data-testid={`img-cart-${id}`}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-2xl">📦</span>
            </div>
          )}
        </div>
      </Link>

      <div className="flex-1 min-w-0">
        <div className="flex justify-between gap-2">
          <div className="flex-1 min-w-0">
            <Link href={`/parts/${slug}`}>
              <h3 className="font-semibold text-sm line-clamp-2 hover-elevate px-2 py-1 rounded-md -mx-2">
                {name}
              </h3>
            </Link>
            <p className="text-xs text-muted-foreground mt-1">
              {brand} • SKU: {sku}
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onRemove?.(id)}
            data-testid={`button-remove-${id}`}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex items-center justify-between mt-3 gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => handleQuantityChange(quantity - 1)}
              disabled={quantity <= 1}
              data-testid={`button-decrease-${id}`}
            >
              <Minus className="h-3 w-3" />
            </Button>
            <Input
              type="number"
              value={quantity}
              onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
              className="w-16 text-center"
              min="1"
              max="99"
              data-testid={`input-quantity-${id}`}
            />
            <Button
              variant="outline"
              size="icon"
              onClick={() => handleQuantityChange(quantity + 1)}
              disabled={quantity >= 99}
              data-testid={`button-increase-${id}`}
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>

          <div className="text-right">
            <div className="text-xs text-muted-foreground">
              {priceRub.toLocaleString('ru-RU')} ₽ × {quantity}
            </div>
            <div className="text-lg font-bold" data-testid={`text-subtotal-${id}`}>
              {subtotal.toLocaleString('ru-RU')} ₽
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
