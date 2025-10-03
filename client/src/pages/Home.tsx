import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import BrandCard from "@/components/BrandCard";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { ChevronRight, Truck, Shield, CreditCard, Zap, Phone, Award, Package, Clock, Percent, Star, TrendingUp, ArrowRight, CheckCircle2, Sparkles, Settings } from "lucide-react";
import type { Brand } from "@shared/schema";
import type { ProductResponse } from "@shared/types";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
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

  const handleSearch = (value: string) => {
    console.log("Search:", value);
    window.location.href = `/parts?search=${encodeURIComponent(value)}`;
  };

  return (
    <div className="min-h-screen bg-background">
      <Header cartItemCount={cartItemCount} />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 min-h-[600px]">
        {/* Complex animated background */}
        <div className="absolute inset-0">
          {/* Animated gradient mesh */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-red-900/20" />
          <div className="absolute inset-0 bg-gradient-to-tl from-cyan-900/10 via-transparent to-indigo-900/10" />
          
          {/* Animated grid pattern */}
          <div className="absolute inset-0 opacity-15 animate-slide" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='grid' width='20' height='20' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 20 0 L 0 0 0 20' fill='none' stroke='%234F46E5' stroke-width='0.5' opacity='0.5'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100' height='100' fill='url(%23grid)'/%3E%3C/svg%3E")`
          }} />
          
          {/* Hexagonal pattern */}
          <div className="absolute inset-0 opacity-5" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='173.2' viewBox='0 0 100 173.2' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%2300D9FF' stroke-width='2'%3E%3Cpolygon points='50,0 93.3,25 93.3,75 50,100 6.7,75 6.7,25'/%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '200px 346px'
          }} />
          
          {/* Animated light orbs */}
          <div className="absolute top-10 left-[10%] w-80 h-80 bg-gradient-to-r from-blue-500/30 to-cyan-500/30 rounded-full filter blur-[120px] animate-pulse" style={{ animationDuration: '4s' }} />
          <div className="absolute top-[30%] right-[15%] w-96 h-96 bg-gradient-to-br from-purple-500/25 to-pink-500/25 rounded-full filter blur-[140px] animate-pulse" style={{ animationDuration: '5s', animationDelay: '1s' }} />
          <div className="absolute bottom-[20%] left-[20%] w-[28rem] h-[28rem] bg-gradient-to-tr from-indigo-500/20 to-blue-500/20 rounded-full filter blur-[160px] animate-pulse" style={{ animationDuration: '6s', animationDelay: '2s' }} />
          <div className="absolute bottom-10 right-[10%] w-72 h-72 bg-gradient-to-l from-red-500/20 to-orange-500/20 rounded-full filter blur-[130px] animate-pulse" style={{ animationDuration: '5.5s', animationDelay: '0.5s' }} />
          
          {/* Radial gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />
          
          {/* Animated scan line effect */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute w-full h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-scan" />
          </div>
        </div>
        
        <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-32">
          <div className="text-center space-y-10">
            
            {/* Main Title */}
            <div className="space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-amber-500/15 border border-amber-500/30 px-6 py-2 rounded-lg">
                <CheckCircle2 className="h-4 w-4 text-amber-400" />
                <span className="text-sm font-bold text-amber-300 uppercase tracking-wide">100% ОРИГИНАЛЬНЫЕ ЗАПЧАСТИ</span>
              </div>
              
              {/* Main Headline */}
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight">
                ЗАПЧАСТИ ДЛЯ ЛЮБОЙ ТЕХНИКИ
              </h1>
              
              {/* Price Banner */}
              <div className="inline-block bg-gradient-to-r from-emerald-600 to-emerald-700 px-8 py-4 rounded-lg shadow-lg">
                <div className="text-2xl md:text-3xl font-bold text-white">
                  САМЫЕ НИЗКИЕ ЦЕНЫ В РФ
                </div>
              </div>
              
              <p className="text-lg md:text-xl text-gray-300">
                Мотоциклы • Квадроциклы • Водная техника • Снегоходы
              </p>
            </div>
            
            {/* Search Bar */}
            <div className="max-w-5xl mx-auto relative">
              <div className="absolute -inset-2 bg-gradient-to-r from-blue-600/20 via-blue-500/20 to-blue-600/20 rounded-2xl blur-xl opacity-50" />
              <div className="relative">
                <SearchBar
                  value={searchQuery}
                  onChange={setSearchQuery}
                  onSearch={handleSearch}
                  variant="dark"
                  placeholder="Поиск по артикулу, названию или бренду..."
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Authentic Parts Banner */}
      <section className="bg-gradient-to-r from-amber-100 via-orange-50 to-amber-100 dark:from-amber-900/20 dark:via-orange-900/20 dark:to-amber-900/20 py-6 relative overflow-hidden border-y border-amber-200/50 dark:border-amber-800/30">
        <div className="relative mx-auto max-w-7xl px-4">
          <div className="flex items-center justify-center gap-6 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="bg-amber-200/50 dark:bg-amber-800/30 p-3 rounded-full">
                <CheckCircle2 className="h-6 w-6 text-amber-700 dark:text-amber-300" />
              </div>
              <div className="text-left">
                <div className="text-amber-900 dark:text-amber-100 font-bold text-lg">100% ОРИГИНАЛ</div>
                <div className="text-amber-700 dark:text-amber-300 text-sm">Гарантия подлинности</div>
              </div>
            </div>
            <div className="w-px h-12 bg-amber-300/50 dark:bg-amber-700/30 hidden md:block" />
            <div className="flex items-center gap-3">
              <div className="bg-amber-200/50 dark:bg-amber-800/30 p-3 rounded-full">
                <Shield className="h-6 w-6 text-amber-700 dark:text-amber-300" />
              </div>
              <div className="text-left">
                <div className="text-amber-900 dark:text-amber-100 font-bold text-lg">СЕРТИФИКАТЫ</div>
                <div className="text-amber-700 dark:text-amber-300 text-sm">Официальный дилер</div>
              </div>
            </div>
            <div className="w-px h-12 bg-amber-300/50 dark:bg-amber-700/30 hidden md:block" />
            <div className="flex items-center gap-3">
              <div className="bg-amber-200/50 dark:bg-amber-800/30 p-3 rounded-full">
                <Award className="h-6 w-6 text-amber-700 dark:text-amber-300" />
              </div>
              <div className="text-left">
                <div className="text-amber-900 dark:text-amber-100 font-bold text-lg">ГАРАНТИЯ</div>
                <div className="text-amber-700 dark:text-amber-300 text-sm">На все товары</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats with Colors */}
      <section className="py-12 bg-gradient-to-b from-muted/20 to-background">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Card className="p-6 text-center hover:shadow-lg transition-all duration-500 border border-blue-200/50 dark:border-blue-800/30 hover:border-blue-300 dark:hover:border-blue-700/50 hover:scale-[1.02]">
              <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 font-display">50,000+</div>
              <div className="text-sm font-bold text-foreground/70 mt-2">Товаров в наличии</div>
            </Card>
            <Card className="p-6 text-center hover:shadow-lg transition-all duration-500 border border-emerald-200/50 dark:border-emerald-800/30 hover:border-emerald-300 dark:hover:border-emerald-700/50 hover:scale-[1.02]">
              <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-emerald-500 via-emerald-600 to-emerald-700 font-display">24/7</div>
              <div className="text-sm font-bold text-foreground/70 mt-2">Поддержка клиентов</div>
            </Card>
            <Card className="p-6 text-center hover:shadow-lg transition-all duration-500 border border-violet-200/50 dark:border-violet-800/30 hover:border-violet-300 dark:hover:border-violet-700/50 hover:scale-[1.02]">
              <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-violet-500 via-violet-600 to-violet-700 font-display">1-2</div>
              <div className="text-sm font-bold text-foreground/70 mt-2">Дня доставка</div>
            </Card>
            <Card className="p-6 text-center hover:shadow-lg transition-all duration-500 border border-rose-200/50 dark:border-rose-800/30 hover:border-rose-300 dark:hover:border-rose-700/50 hover:scale-[1.02]">
              <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-rose-500 via-rose-600 to-rose-700 font-display">15+</div>
              <div className="text-sm font-bold text-foreground/70 mt-2">Лет на рынке</div>
            </Card>
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-16 bg-background">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center mb-12">
            <div className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full mb-4 font-bold text-sm uppercase tracking-wider">
              Официальный дилер
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-foreground font-display">
              ТОПОВЫЕ <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600">БРЕНДЫ</span>
            </h2>
            <p className="text-muted-foreground mt-4 text-lg">Работаем напрямую с производителями</p>
          </div>

          {brandsLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <Card key={i} className="h-32 animate-pulse bg-muted" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {brands.map((brand) => (
                <BrandCard key={brand.slug} name={brand.name} slug={brand.slug} productCount={brand.productCount || 0} />
              ))}
            </div>
          )}
          
          <div className="text-center">
            <Link href="/parts">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white transition-all duration-500 font-bold text-lg px-8 py-6">
                <Package className="mr-2 h-6 w-6" />
                ПОЛНЫЙ КАТАЛОГ 50,000+ ТОВАРОВ
                <ArrowRight className="ml-2 h-6 w-6" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Hot Deals */}
      <section className="py-16 bg-gradient-to-b from-rose-50/50 via-background to-background dark:from-rose-950/10 dark:via-background dark:to-background relative overflow-hidden">
        <div className="absolute top-10 right-10 w-96 h-96 bg-rose-200/30 dark:bg-rose-900/10 rounded-full filter blur-[150px]" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-amber-200/30 dark:bg-amber-900/10 rounded-full filter blur-[150px]" />
        
        <div className="relative mx-auto max-w-7xl px-4">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="relative inline-block">
                <div className="relative bg-gradient-to-r from-rose-400/90 to-orange-400/90 text-white px-8 py-4 rounded-xl shadow-lg">
                  <span className="text-2xl font-bold">🔥 ГОРЯЧИЕ СКИДКИ</span>
                </div>
              </div>
            </div>
            <p className="text-muted-foreground text-lg">Ограниченное количество • Только оригинал</p>
          </div>

          {productsLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
              {[1, 2, 3, 4, 5].map((i) => (
                <Card key={i} className="h-[280px] animate-pulse bg-gray-200" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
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
              <Button size="lg" variant="outline" className="border-2 border-rose-500 text-rose-600 dark:text-rose-400 hover:bg-rose-500 hover:text-white font-bold text-lg px-8 py-6 transition-all duration-500">
                <Percent className="mr-2 h-6 w-6" />
                ВСЕ АКЦИИ И СПЕЦПРЕДЛОЖЕНИЯ
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Original Parts Guarantee Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.3'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
        
        <div className="relative mx-auto max-w-7xl px-4">
          <div className="text-center mb-16">
            <div className="inline-block bg-gradient-to-r from-amber-500 to-amber-600 text-white px-8 py-3 rounded-full mb-6 font-bold text-base uppercase tracking-wider shadow-lg">
              ✓ Гарантия оригинальности
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              ПОЧЕМУ ВЫБИРАЮТ <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">ALL_PARTS</span>
            </h2>
            <p className="text-gray-300 text-lg max-w-3xl mx-auto">
              Мы работаем только с оригинальными запчастями от официальных производителей
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <CheckCircle2 className="h-10 w-10" />,
                title: "100% ОРИГИНАЛ",
                desc: "Только сертифицированные запчасти",
                color: "amber",
              },
              {
                icon: <Truck className="h-10 w-10" />,
                title: "ЭКСПРЕСС ДОСТАВКА",
                desc: "По России от 1 дня",
                color: "blue",
              },
              {
                icon: <Shield className="h-10 w-10" />,
                title: "ОФИЦИАЛЬНАЯ ГАРАНТИЯ",
                desc: "На все товары",
                color: "emerald",
              },
              {
                icon: <Award className="h-10 w-10" />,
                title: "15 ЛЕТ НА РЫНКЕ",
                desc: "Проверено тысячами клиентов",
                color: "violet",
              },
            ].map((feature, idx) => (
              <Card key={idx} className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-md border border-gray-700 hover:border-gray-600 group hover:scale-[1.02] transition-all duration-500 overflow-hidden">
                <div className="p-8 text-center relative">
                  <div className={`w-16 h-16 bg-gradient-to-br from-${feature.color}-500/20 to-${feature.color}-600/20 border border-${feature.color}-500/30 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:scale-105 transition-all duration-500 text-${feature.color}-400`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-white font-bold text-base mb-3">{feature.title}</h3>
                  <p className="text-gray-400 text-sm">{feature.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="mb-6">
                <div className="inline-flex items-center">
                  <div className="bg-blue-600 px-4 py-2 rounded-l-md">
                    <span className="text-2xl font-black text-white">ALL</span>
                  </div>
                  <div className="bg-gray-800 px-4 py-2 rounded-r-md">
                    <span className="text-2xl font-black text-white">PARTS</span>
                  </div>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                <span className="text-amber-400 font-bold">100% оригинальные запчасти</span> для мото, квадро, водной техники и снегоходов. Официальный дилер ведущих мировых брендов.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4 text-base">Каталог</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><Link href="/parts?type=moto" className="hover:text-blue-400 transition-colors duration-300 flex items-center gap-2"><ChevronRight className="h-3 w-3" /> Мотоциклы</Link></li>
                <li><Link href="/parts?type=atv" className="hover:text-blue-400 transition-colors duration-300 flex items-center gap-2"><ChevronRight className="h-3 w-3" /> Квадроциклы</Link></li>
                <li><Link href="/parts?type=water" className="hover:text-blue-400 transition-colors duration-300 flex items-center gap-2"><ChevronRight className="h-3 w-3" /> Водная техника</Link></li>
                <li><Link href="/parts?type=snow" className="hover:text-blue-400 transition-colors duration-300 flex items-center gap-2"><ChevronRight className="h-3 w-3" /> Снегоходы</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4 text-base">Информация</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><a href="#" className="hover:text-blue-400 transition-colors duration-300 flex items-center gap-2"><ChevronRight className="h-3 w-3" /> О компании</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors duration-300 flex items-center gap-2"><ChevronRight className="h-3 w-3" /> Гарантия качества</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors duration-300 flex items-center gap-2"><ChevronRight className="h-3 w-3" /> Сертификаты</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors duration-300 flex items-center gap-2"><ChevronRight className="h-3 w-3" /> Контакты</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4 text-base">Контакты</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-3 text-gray-400">
                  <div className="bg-blue-600/90 p-2 rounded-lg">
                    <Phone className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <div className="text-white font-bold">+7 (495) 123-45-67</div>
                    <div className="text-xs">Звонок бесплатный</div>
                  </div>
                </li>
                <li className="flex items-center gap-3 text-gray-400">
                  <div className="bg-emerald-600/90 p-2 rounded-lg">
                    <Clock className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <div className="text-white font-bold">24/7</div>
                    <div className="text-xs">Работаем круглосуточно</div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="text-gray-400 text-sm">
                  © 2025 ALL_PARTS. Все права защищены.
                </div>
                <Link href="/admin">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-gray-500 hover:text-gray-300 h-8"
                    data-testid="link-admin"
                  >
                    <Settings className="h-3 w-3 mr-1" />
                    Админ
                  </Button>
                </Link>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-yellow-500 text-black font-bold border-0">
                  <CheckCircle2 className="h-3 w-3 mr-1" />
                  100% ОРИГИНАЛ
                </Badge>
                <Badge className="bg-green-600 text-white font-bold border-0">
                  <Shield className="h-3 w-3 mr-1" />
                  СЕРТИФИЦИРОВАНО
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}