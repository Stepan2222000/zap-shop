import { useState } from "react";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Minus, Plus, ShoppingCart, Truck, RotateCcw } from "lucide-react";

export default function ProductDetail() {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const product = {
    id: "1",
    slug: "yamaha-filter-278003041",
    name: "Масляный фильтр для двигателя",
    brand: "Yamaha",
    sku: "278003041",
    priceCurrentRub: 1250,
    priceOldRub: 1500,
    inStock: true,
    quantityAvailable: 24,
    descriptionShort: "Оригинальный масляный фильтр Yamaha для 4-тактных двигателей. Обеспечивает надежную фильтрацию масла и защиту двигателя.",
    images: ["/placeholder1.jpg", "/placeholder2.jpg"],
    attributes: {
      "Тип": "Масляный фильтр",
      "Производитель": "Yamaha (оригинал)",
      "Совместимость": "YZF-R1, YZF-R6, MT-09, FZ-09",
      "Материал": "Целлюлоза + синтетика",
      "Размеры": "65mm x 76mm",
      "Вес": "120г",
    },
  };

  const relatedProducts = [
    {
      id: "2",
      slug: "yamaha-oil-90793",
      name: "Моторное масло Yamalube 10W-40 (1л)",
      brand: "Yamaha",
      sku: "90793-32145",
      priceCurrentRub: 890,
      inStock: true,
    },
    {
      id: "3",
      slug: "yamaha-gasket-5gh",
      name: "Прокладка масляного фильтра",
      brand: "Yamaha",
      sku: "5GH-13440-00",
      priceCurrentRub: 120,
      inStock: true,
    },
  ];

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= 1 && newQuantity <= product.quantityAvailable) {
      setQuantity(newQuantity);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header cartItemCount={2} />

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
                <span className="text-8xl">📦</span>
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
                    <span className="text-2xl">📦</span>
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
                  Артикул: {product.sku}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Badge variant={product.inStock ? "default" : "secondary"}>
                  {product.inStock ? "В наличии" : "Под заказ"}
                </Badge>
                {product.inStock && product.quantityAvailable <= 10 && (
                  <span className="text-sm text-orange-600">
                    Осталось {product.quantityAvailable} шт
                  </span>
                )}
              </div>

              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold" data-testid="text-price">
                  {product.priceCurrentRub.toLocaleString("ru-RU")} ₽
                </span>
                {product.priceOldRub && (
                  <span className="text-xl text-muted-foreground line-through">
                    {product.priceOldRub.toLocaleString("ru-RU")} ₽
                  </span>
                )}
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
                      max={product.quantityAvailable}
                      data-testid="input-quantity"
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleQuantityChange(quantity + 1)}
                      disabled={quantity >= product.quantityAvailable}
                      data-testid="button-increase-quantity"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <Button
                  size="lg"
                  className="w-full"
                  disabled={!product.inStock}
                  onClick={() => console.log("Add to cart:", quantity)}
                  data-testid="button-add-to-cart"
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Добавить в корзину
                </Button>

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

              <div>
                <h2 className="text-lg font-semibold mb-3">Характеристики</h2>
                <div className="space-y-2">
                  {Object.entries(product.attributes).map(([key, value]) => (
                    <div
                      key={key}
                      className="flex justify-between py-2 border-b last:border-0"
                    >
                      <span className="text-muted-foreground">{key}</span>
                      <span className="font-medium text-right">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <section>
            <h2 className="text-2xl font-semibold mb-6">Похожие товары</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard
                  key={relatedProduct.id}
                  {...relatedProduct}
                  onAddToCart={(id) => console.log("Add to cart:", id)}
                />
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
