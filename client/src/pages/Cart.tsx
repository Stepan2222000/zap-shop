import { useState } from "react";
import Header from "@/components/Header";
import CartItem from "@/components/CartItem";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Link } from "wouter";
import { ShoppingBag } from "lucide-react";

interface CartItemData {
  id: string;
  slug: string;
  name: string;
  brand: string;
  sku: string;
  priceRub: number;
  quantity: number;
  image?: string;
}

export default function Cart() {
  const [cartItems, setCartItems] = useState<CartItemData[]>([
    {
      id: "1",
      slug: "yamaha-filter-278003041",
      name: "Масляный фильтр для двигателя",
      brand: "Yamaha",
      sku: "278003041",
      priceRub: 1250,
      quantity: 2,
    },
    {
      id: "2",
      slug: "honda-brake-pad-45022",
      name: "Тормозные колодки задние",
      brand: "Honda",
      sku: "45022-K01-901",
      priceRub: 3200,
      quantity: 1,
    },
  ]);

  const handleQuantityChange = (id: string, quantity: number) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const handleRemove = (id: string) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.priceRub * item.quantity,
    0
  );
  const delivery: number = 0;
  const total: number = subtotal + delivery;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header cartItemCount={0} />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center space-y-4 p-8">
            <ShoppingBag className="h-16 w-16 text-muted-foreground mx-auto" />
            <h1 className="text-2xl font-bold">Корзина пуста</h1>
            <p className="text-muted-foreground">
              Добавьте товары, чтобы начать покупки
            </p>
            <Link href="/parts">
              <Button size="lg" data-testid="button-browse-catalog">
                Перейти в каталог
              </Button>
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header cartItemCount={cartItems.length} />

      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold">Корзина</h1>
            <Button
              variant="ghost"
              onClick={handleClearCart}
              data-testid="button-clear-cart"
            >
              Очистить корзину
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <CartItem
                  key={item.id}
                  {...item}
                  onQuantityChange={handleQuantityChange}
                  onRemove={handleRemove}
                />
              ))}
            </div>

            <div>
              <Card className="p-6 sticky top-20">
                <h2 className="text-xl font-semibold mb-4">Итого</h2>

                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Товары ({cartItems.length})</span>
                    <span data-testid="text-subtotal">
                      {subtotal.toLocaleString("ru-RU")} ₽
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Доставка</span>
                    <span>
                      {delivery === 0
                        ? "Бесплатно"
                        : `${delivery.toLocaleString("ru-RU")} ₽`}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Всего</span>
                    <span data-testid="text-total">
                      {total.toLocaleString("ru-RU")} ₽
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Button
                    size="lg"
                    className="w-full"
                    onClick={() => console.log("Proceed to checkout")}
                    data-testid="button-checkout"
                  >
                    Оформить заказ
                  </Button>
                  <Link href="/parts">
                    <Button
                      variant="outline"
                      size="lg"
                      className="w-full"
                      data-testid="button-continue-shopping"
                    >
                      Продолжить покупки
                    </Button>
                  </Link>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
