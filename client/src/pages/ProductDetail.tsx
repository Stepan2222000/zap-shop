import { useState } from "react";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Minus, Plus, ShoppingCart, Truck, RotateCcw, CheckCircle2 } from "lucide-react";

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
      "Артикул OEM": "278003041",
    },
    compatibleModels: [
      { brand: "Yamaha", model: "YZF-R1", years: "2015-2023" },
      { brand: "Yamaha", model: "YZF-R6", years: "2017-2023" },
      { brand: "Yamaha", model: "MT-09", years: "2014-2023" },
      { brand: "Yamaha", model: "FZ-09", years: "2014-2017" },
      { brand: "Yamaha", model: "MT-10", years: "2016-2023" },
      { brand: "Yamaha", model: "XSR900", years: "2016-2023" },
      { brand: "Yamaha", model: "Tracer 900", years: "2018-2023" },
      { brand: "Yamaha", model: "Niken", years: "2019-2023" },
    ],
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

          {/* Compatible Models Section */}
          <section className="mb-12">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800 rounded-xl p-8 border-2 border-blue-200 dark:border-gray-700">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-blue-600 p-2 rounded-lg">
                  <CheckCircle2 className="h-6 w-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold font-display">Подходит для моделей</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {product.compatibleModels.map((model, index) => (
                  <div
                    key={index}
                    className="bg-white dark:bg-gray-950 rounded-lg p-4 border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 hover:shadow-lg transition-all duration-200"
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-1">
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                          {model.brand}
                        </div>
                        <div className="font-bold text-base mb-1 truncate">
                          {model.model}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {model.years}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  <span className="font-bold">Важно:</span> Перед покупкой уточните совместимость по VIN-коду вашего транспортного средства или проконсультируйтесь с нашими специалистами.
                </p>
              </div>
            </div>
          </section>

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
