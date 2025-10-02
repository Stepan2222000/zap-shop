import { useState } from "react";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import BrandCard from "@/components/BrandCard";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { ChevronRight, Truck, Shield, CreditCard, Zap, Phone, Award, Package, Clock, Percent, Star, TrendingUp, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  const brands = [
    { name: "Yamaha", slug: "yamaha", productCount: 1234 },
    { name: "Honda", slug: "honda", productCount: 1189 },
    { name: "Sea-Doo", slug: "sea-doo", productCount: 956 },
    { name: "Polaris", slug: "polaris", productCount: 845 },
    { name: "Kawasaki", slug: "kawasaki", productCount: 778 },
    { name: "Suzuki", slug: "suzuki", productCount: 667 },
    { name: "Can-Am", slug: "can-am", productCount: 498 },
    { name: "Arctic Cat", slug: "arctic-cat", productCount: 387 },
  ];

  const featuredProducts = [
    {
      id: "1",
      slug: "yamaha-filter-278003041",
      name: "Масляный фильтр Yamaha для двигателя YZF-R1 2015-2023",
      brand: "Yamaha",
      sku: "278003041",
      priceCurrentRub: 1250,
      priceOldRub: 1500,
      inStock: true,
      dealType: "hot" as const,
      rating: 4.8,
    },
    {
      id: "2",
      slug: "honda-brake-pad-45022",
      name: "Тормозные колодки Honda CBR задние оригинал",
      brand: "Honda",
      sku: "45022-K01",
      priceCurrentRub: 3200,
      inStock: true,
      dealType: "free-shipping" as const,
      rating: 4.5,
    },
    {
      id: "3",
      slug: "polaris-belt-3211",
      name: "Ремень вариатора Polaris RZR 1000 усиленный Kevlar",
      brand: "Polaris",
      sku: "3211154",
      priceCurrentRub: 5800,
      priceOldRub: 8900,
      inStock: true,
      dealType: null,
      rating: 4.9,
    },
    {
      id: "4",
      slug: "sea-doo-impeller",
      name: "Импеллер Sea-Doo GTX 260 оригинальный",
      brand: "Sea-Doo",
      sku: "267000636",
      priceCurrentRub: 12500,
      priceOldRub: 14000,
      inStock: true,
      dealType: "hot" as const,
      rating: 5.0,
    },
    {
      id: "5",
      slug: "kawasaki-chain",
      name: "Цепь привода Kawasaki DID 520VX3 усиленная",
      brand: "Kawasaki",
      sku: "520VX3-120",
      priceCurrentRub: 4200,
      priceOldRub: 5500,
      inStock: true,
      dealType: "free-shipping" as const,
      rating: 4.7,
    },
  ];

  const handleSearch = (value: string) => {
    console.log("Search:", value);
    window.location.href = `/parts?search=${encodeURIComponent(value)}`;
  };

  return (
    <div className="min-h-screen bg-white">
      <Header cartItemCount={0} />
      
      {/* Epic Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-black to-blue-950 min-h-[600px]">
        {/* Animated background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }} />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-600 rounded-full filter blur-[120px] opacity-20 animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-red-600 rounded-full filter blur-[150px] opacity-20 animate-pulse" style={{animationDelay: '1s'}} />
          <div className="absolute top-40 right-1/4 w-64 h-64 bg-yellow-500 rounded-full filter blur-[100px] opacity-10 animate-pulse" style={{animationDelay: '2s'}} />
        </div>
        
        <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-32">
          <div className="text-center space-y-10">
            
            {/* Main Title with Creative Typography */}
            <div className="space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center gap-3 bg-gradient-to-r from-yellow-500/30 via-yellow-400/30 to-orange-500/30 backdrop-blur-xl border-2 border-yellow-400/60 px-10 py-4 rounded-2xl shadow-2xl animate-float">
                <CheckCircle2 className="h-6 w-6 text-yellow-300 animate-pulse drop-shadow-lg" />
                <span className="text-lg md:text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-yellow-400 uppercase tracking-[0.2em] font-display drop-shadow-lg">
                  100% ОРИГИНАЛЬНЫЕ ЗАПЧАСТИ
                </span>
                <Sparkles className="h-6 w-6 text-yellow-300 animate-pulse drop-shadow-lg" />
              </div>
              
              {/* Main Headline */}
              <div className="space-y-4">
                <h1 className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-black leading-[0.9] font-display">
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-indigo-500 drop-shadow-[0_0_40px_rgba(59,130,246,0.7)]" style={{letterSpacing: '0.02em'}}>
                    ВСЁ ДЛЯ
                  </span>
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-orange-500 to-yellow-500 mt-2 drop-shadow-[0_0_40px_rgba(239,68,68,0.7)]" style={{letterSpacing: '0.05em'}}>
                    ВАШЕЙ ТЕХНИКИ
                  </span>
                </h1>
              </div>
              
              {/* Price Banner - Redesigned */}
              <div className="relative inline-block mt-10">
                <div className="absolute -inset-1 bg-gradient-to-r from-emerald-400 via-green-500 to-emerald-600 blur-2xl opacity-75 animate-pulse" />
                <div className="relative">
                  <div className="bg-gradient-to-r from-emerald-500 via-green-500 to-emerald-600 px-12 py-6 rounded-3xl shadow-2xl border-4 border-emerald-300/50 backdrop-blur-sm">
                    <div className="flex items-center justify-center gap-4">
                      <div className="text-5xl">💰</div>
                      <div className="text-left">
                        <div className="text-2xl md:text-4xl font-black text-white font-display tracking-tight drop-shadow-lg">
                          САМЫЕ НИЗКИЕ ЦЕНЫ РФ
                        </div>
                        <div className="text-base md:text-lg font-bold text-emerald-50 mt-1">
                          Прямые контракты с производителями
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-center gap-8 text-xl md:text-2xl text-gray-200 font-bold mt-10 flex-wrap">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                  <span>Мотоциклы</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  <span>Квадроциклы</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse" />
                  <span>Водная техника</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
                  <span>Снегоходы</span>
                </div>
              </div>
            </div>
            
            {/* Search Bar with Epic Glow */}
            <div className="max-w-5xl mx-auto relative">
              <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 via-red-600 to-yellow-500 rounded-2xl blur-2xl opacity-40 animate-pulse" />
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

            {/* Quick Categories with Colors */}
            <div className="flex flex-wrap justify-center gap-3">
              {[
                { name: "Фильтры", color: "from-blue-500 to-blue-700" },
                { name: "Масла", color: "from-yellow-500 to-orange-600" },
                { name: "Тормоза", color: "from-red-500 to-red-700" },
                { name: "Ремни", color: "from-gray-600 to-gray-800" },
                { name: "Цепи", color: "from-purple-500 to-purple-700" },
                { name: "Свечи", color: "from-green-500 to-green-700" },
              ].map((cat) => (
                <Link key={cat.name} href={`/parts?category=${cat.name.toLowerCase()}`}>
                  <Button 
                    size="lg"
                    className={`bg-gradient-to-r ${cat.color} text-white hover:scale-110 transition-all duration-300 font-bold font-display shadow-xl hover:shadow-2xl border-0`}
                  >
                    {cat.name}
                  </Button>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Authentic Parts Banner */}
      <section className="bg-gradient-to-r from-yellow-500 via-yellow-400 to-orange-500 py-6 shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 animate-shimmer" />
        <div className="relative mx-auto max-w-7xl px-4">
          <div className="flex items-center justify-center gap-6 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-3 rounded-full">
                <CheckCircle2 className="h-6 w-6 text-white" />
              </div>
              <div className="text-left">
                <div className="text-white font-black text-xl font-display">100% ОРИГИНАЛ</div>
                <div className="text-white/90 text-sm">Гарантия подлинности</div>
              </div>
            </div>
            <div className="w-px h-12 bg-white/30 hidden md:block" />
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-3 rounded-full">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div className="text-left">
                <div className="text-white font-black text-xl font-display">СЕРТИФИКАТЫ</div>
                <div className="text-white/90 text-sm">Официальный дилер</div>
              </div>
            </div>
            <div className="w-px h-12 bg-white/30 hidden md:block" />
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-3 rounded-full">
                <Award className="h-6 w-6 text-white" />
              </div>
              <div className="text-left">
                <div className="text-white font-black text-xl font-display">ГАРАНТИЯ</div>
                <div className="text-white/90 text-sm">На все товары</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats with Colors */}
      <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Card className="p-6 text-center hover:shadow-2xl transition-all duration-300 border-2 border-blue-200 hover:border-blue-400 hover:scale-105 bg-gradient-to-br from-blue-50 to-white">
              <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-800 font-display">50,000+</div>
              <div className="text-sm font-bold text-gray-700 mt-2">Товаров в наличии</div>
            </Card>
            <Card className="p-6 text-center hover:shadow-2xl transition-all duration-300 border-2 border-green-200 hover:border-green-400 hover:scale-105 bg-gradient-to-br from-green-50 to-white">
              <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-800 font-display">24/7</div>
              <div className="text-sm font-bold text-gray-700 mt-2">Поддержка клиентов</div>
            </Card>
            <Card className="p-6 text-center hover:shadow-2xl transition-all duration-300 border-2 border-purple-200 hover:border-purple-400 hover:scale-105 bg-gradient-to-br from-purple-50 to-white">
              <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-purple-800 font-display">1-2</div>
              <div className="text-sm font-bold text-gray-700 mt-2">Дня доставка</div>
            </Card>
            <Card className="p-6 text-center hover:shadow-2xl transition-all duration-300 border-2 border-red-200 hover:border-red-400 hover:scale-105 bg-gradient-to-br from-red-50 to-white">
              <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-800 font-display">15+</div>
              <div className="text-sm font-bold text-gray-700 mt-2">Лет на рынке</div>
            </Card>
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center mb-12">
            <div className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full mb-4 font-bold text-sm uppercase tracking-wider">
              Официальный дилер
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 font-display">
              ТОПОВЫЕ <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600">БРЕНДЫ</span>
            </h2>
            <p className="text-gray-600 mt-4 text-lg">Работаем напрямую с производителями</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {brands.map((brand) => (
              <BrandCard key={brand.slug} {...brand} />
            ))}
          </div>
          
          <div className="text-center">
            <Link href="/parts">
              <Button size="lg" className="bg-gradient-to-r from-red-600 via-red-700 to-orange-600 hover:from-red-700 hover:via-red-800 hover:to-orange-700 text-white shadow-2xl hover:shadow-3xl transition-all duration-300 font-bold text-lg px-8 py-6 font-display">
                <Package className="mr-2 h-6 w-6" />
                ПОЛНЫЙ КАТАЛОГ 50,000+ ТОВАРОВ
                <ArrowRight className="ml-2 h-6 w-6" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Hot Deals with Epic Design */}
      <section className="py-16 bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 relative overflow-hidden">
        <div className="absolute top-10 right-10 w-96 h-96 bg-red-300 rounded-full filter blur-[150px] opacity-20 animate-pulse" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-yellow-300 rounded-full filter blur-[150px] opacity-20 animate-pulse" style={{animationDelay: '1s'}} />
        
        <div className="relative mx-auto max-w-7xl px-4">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="relative inline-block">
                <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-orange-600 blur-xl opacity-60 animate-pulse" />
                <div className="relative bg-gradient-to-r from-orange-500 via-red-600 to-red-700 text-white px-8 py-4 rounded-2xl transform -rotate-2 shadow-2xl">
                  <span className="text-4xl font-black font-display">🔥 ГОРЯЧИЕ СКИДКИ</span>
                </div>
              </div>
            </div>
            <p className="text-gray-700 text-xl font-semibold">Ограниченное количество • Только оригинал</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                {...product}
                onAddToCart={(id) => console.log("Add to cart:", id)}
              />
            ))}
          </div>
          
          <div className="text-center">
            <Link href="/parts?sort=discount">
              <Button size="lg" variant="outline" className="border-3 border-red-600 text-red-600 hover:bg-red-600 hover:text-white font-bold text-lg px-8 py-6 font-display shadow-xl hover:shadow-2xl transition-all duration-300">
                <Percent className="mr-2 h-6 w-6" />
                ВСЕ АКЦИИ И СПЕЦПРЕДЛОЖЕНИЯ
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Original Parts Guarantee Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.3'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
        
        <div className="relative mx-auto max-w-7xl px-4">
          <div className="text-center mb-16">
            <div className="inline-block bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-8 py-3 rounded-full mb-6 font-black text-lg uppercase tracking-wider animate-pulse shadow-2xl">
              ✓ Гарантия оригинальности
            </div>
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6 font-display">
              ПОЧЕМУ ВЫБИРАЮТ <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">ALL_PARTS</span>
            </h2>
            <p className="text-gray-300 text-xl max-w-3xl mx-auto">
              Мы работаем только с оригинальными запчастями от официальных производителей
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <CheckCircle2 className="h-10 w-10" />,
                title: "100% ОРИГИНАЛ",
                desc: "Только сертифицированные запчасти",
                gradient: "from-yellow-400 to-yellow-600",
                delay: "0s",
              },
              {
                icon: <Truck className="h-10 w-10" />,
                title: "ЭКСПРЕСС ДОСТАВКА",
                desc: "По России от 1 дня",
                gradient: "from-blue-500 to-blue-700",
                delay: "0.1s",
              },
              {
                icon: <Shield className="h-10 w-10" />,
                title: "ОФИЦИАЛЬНАЯ ГАРАНТИЯ",
                desc: "На все товары",
                gradient: "from-green-500 to-green-700",
                delay: "0.2s",
              },
              {
                icon: <Award className="h-10 w-10" />,
                title: "15 ЛЕТ НА РЫНКЕ",
                desc: "Проверено тысячами клиентов",
                gradient: "from-purple-500 to-purple-700",
                delay: "0.3s",
              },
            ].map((feature, idx) => (
              <Card key={idx} className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-md border-2 border-gray-700 hover:border-gray-500 group hover:scale-105 transition-all duration-300 overflow-hidden" style={{animationDelay: feature.delay}}>
                <div className="p-8 text-center relative">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${feature.gradient}" />
                  <div className={`w-20 h-20 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 text-white`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-white font-black text-lg mb-3 font-display">{feature.title}</h3>
                  <p className="text-gray-400 text-sm">{feature.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t-4 border-red-600 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <svg width="55" height="55" viewBox="0 0 100 100" className="drop-shadow-2xl">
                  <defs>
                    <linearGradient id="footerLogoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#EF4444" />
                      <stop offset="50%" stopColor="#F97316" />
                      <stop offset="100%" stopColor="#FBBF24" />
                    </linearGradient>
                  </defs>
                  <circle cx="50" cy="50" r="35" fill="url(#footerLogoGradient)" />
                  <circle cx="50" cy="50" r="20" fill="#1F2937" />
                  <circle cx="50" cy="50" r="8" fill="url(#footerLogoGradient)" />
                  <circle cx="50" cy="50" r="4" fill="#1F2937" />
                  <path d="M 50 15 L 55 25 L 45 25 Z" fill="url(#footerLogoGradient)" />
                  <path d="M 85 50 L 75 55 L 75 45 Z" fill="url(#footerLogoGradient)" />
                  <path d="M 50 85 L 55 75 L 45 75 Z" fill="url(#footerLogoGradient)" />
                  <path d="M 15 50 L 25 55 L 25 45 Z" fill="url(#footerLogoGradient)" />
                </svg>
                <div className="flex flex-col leading-none">
                  <div className="flex items-baseline gap-0.5">
                    <span className="text-3xl font-black text-white font-display tracking-tight">
                      ALL
                    </span>
                    <span className="text-3xl font-black text-red-500 font-display">_</span>
                    <span className="text-3xl font-black font-display tracking-tight" style={{
                      background: 'linear-gradient(135deg, #EF4444 0%, #F97316 50%, #FBBF24 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent'
                    }}>
                      PARTS
                    </span>
                  </div>
                  <span className="text-[10px] font-bold tracking-widest uppercase mt-1" style={{
                    background: 'linear-gradient(90deg, #FBBF24, #FCD34D)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}>
                    оригинал • гарантия
                  </span>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                <span className="text-yellow-400 font-bold">100% оригинальные запчасти</span> для мото, квадро, водной техники и снегоходов. Официальный дилер ведущих мировых брендов.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-black mb-4 text-lg font-display">Каталог</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><Link href="/parts?type=moto" className="hover:text-red-500 transition-colors flex items-center gap-2"><ChevronRight className="h-3 w-3" /> Мотоциклы</Link></li>
                <li><Link href="/parts?type=atv" className="hover:text-red-500 transition-colors flex items-center gap-2"><ChevronRight className="h-3 w-3" /> Квадроциклы</Link></li>
                <li><Link href="/parts?type=water" className="hover:text-red-500 transition-colors flex items-center gap-2"><ChevronRight className="h-3 w-3" /> Водная техника</Link></li>
                <li><Link href="/parts?type=snow" className="hover:text-red-500 transition-colors flex items-center gap-2"><ChevronRight className="h-3 w-3" /> Снегоходы</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-black mb-4 text-lg font-display">Информация</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><a href="#" className="hover:text-red-500 transition-colors flex items-center gap-2"><ChevronRight className="h-3 w-3" /> О компании</a></li>
                <li><a href="#" className="hover:text-red-500 transition-colors flex items-center gap-2"><ChevronRight className="h-3 w-3" /> Гарантия качества</a></li>
                <li><a href="#" className="hover:text-red-500 transition-colors flex items-center gap-2"><ChevronRight className="h-3 w-3" /> Сертификаты</a></li>
                <li><a href="#" className="hover:text-red-500 transition-colors flex items-center gap-2"><ChevronRight className="h-3 w-3" /> Контакты</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-black mb-4 text-lg font-display">Контакты</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-3 text-gray-400">
                  <div className="bg-red-600 p-2 rounded-lg">
                    <Phone className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <div className="text-white font-bold">+7 (495) 123-45-67</div>
                    <div className="text-xs">Звонок бесплатный</div>
                  </div>
                </li>
                <li className="flex items-center gap-3 text-gray-400">
                  <div className="bg-blue-600 p-2 rounded-lg">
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
              <div className="text-gray-400 text-sm">
                © 2025 ALL_PARTS. Все права защищены.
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