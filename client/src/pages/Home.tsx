import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import BrandCard from "@/components/BrandCard";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { ChevronRight, Truck, Shield, Award, Package, Clock, Settings } from "lucide-react";
import type { Brand } from "@shared/schema";
import type { ProductResponse } from "@shared/types";

export default function Home() {
  const { toast } = useToast();

  // Fetch brands
  const { data: brands = [], isLoading: brandsLoading } = useQuery<Brand[]>({
    queryKey: ['/api/brands'],
  });

  // Fetch featured products
  const { data: featuredProducts = [], isLoading: productsLoading } = useQuery<ProductResponse[]>({
    queryKey: ['/api/products/featured'],
  });

  // Fetch cart count
  const { data: cartData } = useQuery<any[]>({
    queryKey: ["/api/cart"],
  });
  const cartItemCount = cartData?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  const addToCartMutation = useMutation({
    mutationFn: async (data: { productId: number; quantity: number }) =>
      apiRequest("POST", "/api/cart", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      toast({
        title: "Товар добавлен в корзину",
        description: "Товар успешно добавлен",
      });
    },
    onError: () => {
      toast({
        title: "Ошибка",
        description: "Не удалось добавить товар в корзину",
        variant: "destructive",
      });
    },
  });

  const handleAddToCart = (productId: string) => {
    addToCartMutation.mutate({
      productId: parseInt(productId),
      quantity: 1,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header cartItemCount={cartItemCount} />

      {/* Info Banner */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 xl:px-12 py-6 sm:py-8 lg:py-12">
          <div className="flex items-center justify-center gap-4 sm:gap-8 lg:gap-16 flex-wrap">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="bg-primary/10 p-2 sm:p-2.5 rounded-lg">
                <Shield className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
              </div>
              <div className="text-left">
                <div className="text-foreground font-medium text-xs sm:text-sm">100% оригинал</div>
                <div className="text-muted-foreground text-xs sm:text-sm hidden sm:block">Гарантия подлинности</div>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="bg-primary/10 p-2 sm:p-2.5 rounded-lg">
                <Truck className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
              </div>
              <div className="text-left">
                <div className="text-foreground font-medium text-xs sm:text-sm">Быстрая доставка</div>
                <div className="text-muted-foreground text-xs sm:text-sm hidden sm:block">По всей России</div>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="bg-primary/10 p-2 sm:p-2.5 rounded-lg">
                <Award className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
              </div>
              <div className="text-left">
                <div className="text-foreground font-medium text-xs sm:text-sm">Гарантия</div>
                <div className="text-muted-foreground text-xs sm:text-sm hidden sm:block">На все товары</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-8 sm:py-12 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-8">
            <Card className="p-4 sm:p-6 lg:p-8 text-center">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-medium text-foreground mb-2 sm:mb-3">50,000+</div>
              <div className="text-xs sm:text-sm lg:text-base text-muted-foreground">Товаров в наличии</div>
            </Card>
            <Card className="p-4 sm:p-6 lg:p-8 text-center">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-medium text-foreground mb-2 sm:mb-3">24/7</div>
              <div className="text-xs sm:text-sm lg:text-base text-muted-foreground">Поддержка клиентов</div>
            </Card>
            <Card className="p-4 sm:p-6 lg:p-8 text-center">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-medium text-foreground mb-2 sm:mb-3">1-2</div>
              <div className="text-xs sm:text-sm lg:text-base text-muted-foreground">Дня доставка</div>
            </Card>
            <Card className="p-4 sm:p-6 lg:p-8 text-center">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-medium text-foreground mb-2 sm:mb-3">15+</div>
              <div className="text-xs sm:text-sm lg:text-base text-muted-foreground">Лет на рынке</div>
            </Card>
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-8 sm:py-12 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <Badge variant="secondary" className="mb-3 sm:mb-4 text-xs">
              Официальный дилер
            </Badge>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium text-foreground mb-3 sm:mb-4 tracking-tight">
              Топовые бренды
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">Работаем напрямую с производителями</p>
          </div>

          {brandsLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-8 sm:mb-12">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <Card key={i} className="h-32 sm:h-36 lg:h-40 animate-pulse bg-muted" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-8 sm:mb-12">
              {brands.map((brand) => (
                <BrandCard key={brand.slug} name={brand.name} slug={brand.slug} productCount={brand.productCount || 0} />
              ))}
            </div>
          )}

          <div className="text-center">
            <Link href="/parts">
              <Button size="default" className="w-full sm:w-auto text-sm sm:text-base">
                <Package className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                <span className="hidden sm:inline">Полный каталог 50,000+ товаров</span>
                <span className="sm:hidden">Каталог</span>
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-8 sm:py-12 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <Badge variant="default" className="mb-3 sm:mb-4 text-xs">
              Горячие предложения
            </Badge>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium text-foreground mb-3 sm:mb-4 tracking-tight">
              Специальные предложения
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">Ограниченное количество • Только оригинал</p>
          </div>

          {productsLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-6 mb-8 sm:mb-12">
              {[1, 2, 3, 4, 5].map((i) => (
                <Card key={i} className="h-80 sm:h-96 animate-pulse bg-muted" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-6 mb-8 sm:mb-12">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  {...product}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          )}

          <div className="text-center">
            <Link href="/parts?sort=discount">
              <Button size="default" variant="outline" className="w-full sm:w-auto text-sm sm:text-base">
                <span className="hidden sm:inline">Все акции и спецпредложения</span>
                <span className="sm:hidden">Все акции</span>
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-8 sm:py-12 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <Badge variant="secondary" className="mb-3 sm:mb-4 text-xs">
              Гарантия оригинальности
            </Badge>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium text-foreground mb-3 sm:mb-4 tracking-tight">
              Почему выбирают нас
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed px-4">
              Мы работаем только с оригинальными запчастями от официальных производителей
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {[
              {
                icon: <Shield className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8" />,
                title: "100% оригинал",
                desc: "Только сертифицированные запчасти",
              },
              {
                icon: <Truck className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8" />,
                title: "Экспресс доставка",
                desc: "По России от 1 дня",
              },
              {
                icon: <Award className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8" />,
                title: "Официальная гарантия",
                desc: "На все товары",
              },
              {
                icon: <Clock className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8" />,
                title: "15 лет на рынке",
                desc: "Проверено тысячами клиентов",
              },
            ].map((feature, idx) => (
              <Card key={idx} className="p-5 sm:p-6 lg:p-8 text-center">
                <div className="w-12 h-12 sm:w-13 sm:h-13 lg:w-14 lg:h-14 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4 sm:mb-5 text-primary">
                  {feature.icon}
                </div>
                <h3 className="text-foreground font-medium text-sm sm:text-base mb-1.5 sm:mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">{feature.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
            <div>
              <div className="mb-4">
                <span className="text-xl font-semibold text-foreground">
                  SmartRecipe<span className="text-primary">Book</span>
                </span>
              </div>
              <p className="text-muted-foreground text-sm">
                100% оригинальные запчасти для мото, квадро, водной техники и снегоходов. Официальный дилер ведущих мировых брендов.
              </p>
            </div>

            <div>
              <h4 className="text-foreground font-semibold mb-4 text-sm">Каталог</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/parts?type=moto" className="hover:text-foreground transition-colors">Мотоциклы</Link></li>
                <li><Link href="/parts?type=atv" className="hover:text-foreground transition-colors">Квадроциклы</Link></li>
                <li><Link href="/parts?type=water" className="hover:text-foreground transition-colors">Водная техника</Link></li>
                <li><Link href="/parts?type=snow" className="hover:text-foreground transition-colors">Снегоходы</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-foreground font-semibold mb-4 text-sm">Информация</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">О компании</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Гарантия качества</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Сертификаты</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Контакты</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-foreground font-semibold mb-4 text-sm">Контакты</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>
                  <div className="font-medium text-foreground">+7 (495) 123-45-67</div>
                  <div className="text-xs">Звонок бесплатный</div>
                </li>
                <li>
                  <div className="font-medium text-foreground">24/7</div>
                  <div className="text-xs">Работаем круглосуточно</div>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-muted-foreground text-sm">
                © 2025 SmartRecipeBook. Все права защищены.
              </div>
              <Link href="/admin">
                <Button
                  variant="ghost"
                  size="sm"
                  data-testid="link-admin"
                >
                  <Settings className="h-4 w-4 mr-2" />
                  Админ
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
