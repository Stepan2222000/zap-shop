import { useState } from "react";
import { useRoute } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Minus, Plus, ShoppingCart, Truck, RotateCcw, Bike, Package } from "lucide-react";
import type { ProductResponse } from "@shared/types";

export default function ProductDetail() {
  const [, params] = useRoute("/parts/:slug");
  const slug = params?.slug || "";
  const { toast } = useToast();
  
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const { data: product, isLoading } = useQuery<ProductResponse>({
    queryKey: ["/api/products", slug],
    enabled: !!slug,
  });

  const { data: cartData } = useQuery<any[]>({
    queryKey: ["/api/cart"],
  });
  const cartItemCount = cartData?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  const addToCartMutation = useMutation({
    mutationFn: async (data: { productId: number; quantity: number; isInternationalOrder: boolean }) =>
      apiRequest("POST", "/api/cart", data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      toast({
        title: "Товар добавлен в корзину",
        description: `Количество: ${quantity} шт (${variables.isInternationalOrder ? "Международный заказ" : "Локальная доставка"})`,
      });
      setQuantity(1);
    },
    onError: () => {
      toast({
        title: "Ошибка",
        description: "Не удалось добавить товар в корзину",
        variant: "destructive",
      });
    },
  });

  const handleAddToCart = (isInternational: boolean) => {
    if (product) {
      addToCartMutation.mutate({
        productId: parseInt(product.id),
        quantity,
        isInternationalOrder: isInternational,
      });
    }
  };

  const handleQuantityChange = (newQuantity: number) => {
    if (product && newQuantity >= 1 && newQuantity <= (product.quantityAvailable || 1)) {
      setQuantity(newQuantity);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header cartItemCount={cartItemCount} />
        <main className="flex-1 flex items-center justify-center">
          <p>Загрузка...</p>
        </main>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header cartItemCount={cartItemCount} />
        <main className="flex-1 flex items-center justify-center">
          <p>Товар не найден</p>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header cartItemCount={cartItemCount} />

      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <div className="mb-6">
            <Breadcrumbs
              items={[
                { label: "Главная", href: "/" },
                { label: "Запчасти", href: "/parts" },
                { label: "Yamaha", href: "/parts?brand=yamaha" },
                { label: product.name },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <div className="space-y-4">
              <div className="aspect-square bg-muted rounded-lg flex items-center justify-center overflow-hidden">
                <Package className="w-32 h-32 text-muted-foreground" />
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[0, 1, 2, 3].map((index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square bg-muted rounded-md flex items-center justify-center hover-elevate active-elevate-2 ${
                      selectedImage === index ? "ring-2 ring-primary" : ""
                    }`}
                    data-testid={`button-image-${index}`}
                  >
                    <Package className="w-6 h-6 text-muted-foreground" />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <div className="text-sm text-muted-foreground uppercase mb-2">
                  {product.brand}
                </div>
                <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
                <p className="text-sm font-mono text-muted-foreground">
                  Артикул: {Array.isArray(product.sku) ? product.sku.join(", ") : product.sku}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Badge variant={product.inStock ? "default" : "secondary"}>
                  {product.inStock ? "В наличии" : "Под заказ"}
                </Badge>
                {product.inStock && product.quantityAvailable !== null && product.quantityAvailable <= 10 && (
                  <span className="text-sm text-orange-600">
                    Осталось {product.quantityAvailable} шт
                  </span>
                )}
              </div>

              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold" data-testid="text-price">
                  {(product.inStock ? product.priceLocalRub : product.priceInternationalRub).toLocaleString("ru-RU")} ₽
                </span>
              </div>

              <p className="text-muted-foreground">{product.descriptionShort}</p>

              <Separator />

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium">Количество:</span>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleQuantityChange(quantity - 1)}
                      disabled={quantity <= 1}
                      data-testid="button-decrease-quantity"
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <Input
                      type="number"
                      value={quantity}
                      onChange={(e) =>
                        handleQuantityChange(parseInt(e.target.value) || 1)
                      }
                      className="w-20 text-center"
                      min="1"
                      max={product.quantityAvailable || undefined}
                      data-testid="input-quantity"
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleQuantityChange(quantity + 1)}
                      disabled={quantity >= (product.quantityAvailable || 999)}
                      data-testid="button-increase-quantity"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <Button
                    size="lg"
                    className="w-full"
                    disabled={!product.inStock || addToCartMutation.isPending}
                    onClick={() => handleAddToCart(false)}
                    data-testid="button-add-to-cart-local"
                  >
                    <ShoppingCart className="h-5 w-5 mr-2" />
                    <div className="flex flex-col items-start text-left flex-1">
                      <span className="font-bold">{product.priceLocalRub.toLocaleString("ru-RU")} ₽</span>
                      <span className="text-xs opacity-80">
                        {product.inStock ? "В наличии" : "Нет в наличии"} • {product.deliveryTimeLocal || "~3-5 дней"}
                      </span>
                    </div>
                  </Button>
                  
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full"
                    disabled={addToCartMutation.isPending}
                    onClick={() => handleAddToCart(true)}
                    data-testid="button-add-to-cart-international"
                  >
                    <ShoppingCart className="h-5 w-5 mr-2" />
                    <div className="flex flex-col items-start text-left flex-1">
                      <span className="font-bold">{product.priceInternationalRub.toLocaleString("ru-RU")} ₽</span>
                      <span className="text-xs opacity-80">Под заказ • {product.deliveryTimeInternational || "~14-21 день"}</span>
                    </div>
                  </Button>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Truck className="h-4 w-4" />
                    <span>Доставка 2-5 дней</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <RotateCcw className="h-4 w-4" />
                    <span>Возврат 14 дней</span>
                  </div>
                </div>
              </div>

              <Separator />

              {product.descriptionShort && (
                <div>
                  <h2 className="text-lg font-semibold mb-3">Описание</h2>
                  <p className="text-muted-foreground">{product.descriptionShort}</p>
                </div>
              )}
            </div>
          </div>

          {product.compatibleModels && product.compatibleModels.length > 0 && (
            <div className="bg-card rounded-lg p-6 border">
              <h2 className="text-xl font-semibold mb-4" data-testid="heading-compatible-models">
                Совместимые модели техники
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {product.compatibleModels.map((model, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-3 bg-muted/50 rounded-md"
                    data-testid={`compatible-model-${index}`}
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Bike className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm" data-testid={`model-name-${index}`}>
                        {model.brandName} {model.modelName}
                      </p>
                      <p className="text-xs text-muted-foreground" data-testid={`model-years-${index}`}>
                        {model.years}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
