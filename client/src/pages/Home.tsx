import { useState } from "react";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import BrandCard from "@/components/BrandCard";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { ChevronRight, Truck, Shield, CreditCard, Zap, Phone, Award, Package, Clock, Percent, Star, TrendingUp, ArrowRight } from "lucide-react";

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
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-black via-gray-900 to-red-900">
        {/* Animated background particles */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.3'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>
        
        <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-32">
          <div className="text-center space-y-8">
            {/* Premium Badge */}
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-red-600/20 to-red-800/20 backdrop-blur-md border border-red-500/30 px-6 py-2 rounded-full">
              <Zap className="h-4 w-4 text-yellow-400 animate-pulse" />
              <span className="text-sm font-black text-white uppercase tracking-wider">Премиум качество • Быстрая доставка</span>
            </div>
            
            {/* Main Title */}
            <div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-none">
                <span className="block bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">
                  ОРИГИНАЛЬНЫЕ
                </span>
                <span className="block text-transparent bg-gradient-to-r from-red-400 to-red-600 bg-clip-text mt-2">
                  ЗАПЧАСТИ
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mt-4 font-light">
                для мото, квадро, водной техники и снегоходов
              </p>
            </div>
            
            {/* Search Bar with glow effect */}
            <div className="max-w-4xl mx-auto relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-red-600 via-red-500 to-orange-600 rounded-xl blur-lg opacity-40 animate-pulse" />
              <div className="relative">
                <SearchBar
                  value={searchQuery}
                  onChange={setSearchQuery}
                  onSearch={handleSearch}
                  variant="dark"
                  placeholder="Введите артикул, название или бренд..."
                />
              </div>
            </div>

            {/* Quick Categories */}
            <div className="flex flex-wrap justify-center gap-3">
              {["Фильтры", "Масла", "Тормоза", "Ремни", "Цепи", "Свечи"].map((cat) => (
                <Link key={cat} href={`/parts?category=${cat.toLowerCase()}`}>
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="bg-white/10 backdrop-blur-md text-white border-white/20 hover:bg-white/20 hover:border-white/40 hover:scale-105 transition-all duration-300 font-bold"
                  >
                    {cat}
                  </Button>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-gradient-to-r from-red-600 to-red-700 py-4 shadow-xl">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center text-white">
              <div className="text-3xl font-black">50,000+</div>
              <div className="text-xs uppercase tracking-wider opacity-90">Товаров</div>
            </div>
            <div className="text-center text-white">
              <div className="text-3xl font-black">24/7</div>
              <div className="text-xs uppercase tracking-wider opacity-90">Поддержка</div>
            </div>
            <div className="text-center text-white">
              <div className="text-3xl font-black">1-2 дня</div>
              <div className="text-xs uppercase tracking-wider opacity-90">Доставка</div>
            </div>
            <div className="text-center text-white">
              <div className="text-3xl font-black">100%</div>
              <div className="text-xs uppercase tracking-wider opacity-90">Гарантия</div>
            </div>
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-4xl font-black text-gray-900">ПОПУЛЯРНЫЕ БРЕНДЫ</h2>
              <p className="text-gray-600 mt-2">Официальный дилер всех представленных брендов</p>
            </div>
            <Link href="/parts">
              <Button size="lg" className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white shadow-xl hover:shadow-2xl transition-all duration-300 font-bold">
                Весь каталог
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {brands.map((brand) => (
              <BrandCard key={brand.slug} {...brand} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-red-600 blur-xl opacity-40 animate-pulse" />
                <div className="relative bg-gradient-to-r from-orange-500 to-red-600 text-white px-4 py-2 rounded-lg">
                  <span className="text-2xl font-black">🔥 HOT DEALS</span>
                </div>
              </div>
              <div>
                <h2 className="text-3xl font-black text-gray-900">ГОРЯЧИЕ ПРЕДЛОЖЕНИЯ</h2>
                <p className="text-gray-600">Ограниченное количество!</p>
              </div>
            </div>
            <Link href="/parts?sort=discount">
              <Button variant="outline" size="lg" className="border-2 border-red-600 text-red-600 hover:bg-red-50 font-bold">
                Все акции
                <Percent className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                {...product}
                onAddToCart={(id) => console.log("Add to cart:", id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Premium Features */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.02'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
        
        <div className="relative mx-auto max-w-7xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-white mb-4">ПОЧЕМУ ВЫБИРАЮТ НАС</h2>
            <p className="text-gray-400 text-lg">Более 10 лет на рынке автозапчастей</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Truck className="h-8 w-8" />,
                title: "ЭКСПРЕСС ДОСТАВКА",
                desc: "По России от 1 дня",
                color: "from-blue-500 to-blue-700",
              },
              {
                icon: <Shield className="h-8 w-8" />,
                title: "100% ОРИГИНАЛ",
                desc: "Гарантия подлинности",
                color: "from-green-500 to-green-700",
              },
              {
                icon: <Phone className="h-8 w-8" />,
                title: "ПОДДЕРЖКА 24/7",
                desc: "Консультация экспертов",
                color: "from-purple-500 to-purple-700",
              },
              {
                icon: <Award className="h-8 w-8" />,
                title: "ГАРАНТИЯ ВОЗВРАТА",
                desc: "30 дней на возврат",
                color: "from-orange-500 to-orange-700",
              },
            ].map((feature, idx) => (
              <Card key={idx} className="bg-gray-800/50 backdrop-blur-md border-gray-700 hover:border-gray-600 group hover:scale-105 transition-all duration-300">
                <div className="p-6 text-center">
                  <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl group-hover:shadow-2xl group-hover:scale-110 transition-all duration-300`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-white font-bold text-sm mb-2">{feature.title}</h3>
                  <p className="text-gray-400 text-xs">{feature.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="bg-gradient-to-r from-red-600 to-red-700 px-4 py-2 inline-block transform skew-x-[-10deg] mb-4">
                <span className="text-2xl font-black text-white italic">ALL_PARTS</span>
              </div>
              <p className="text-gray-400 text-sm">
                Официальный дилер запчастей для мото, квадро и водной техники
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Каталог</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/parts?type=moto" className="hover:text-white transition-colors">Мотоциклы</Link></li>
                <li><Link href="/parts?type=atv" className="hover:text-white transition-colors">Квадроциклы</Link></li>
                <li><Link href="/parts?type=water" className="hover:text-white transition-colors">Водная техника</Link></li>
                <li><Link href="/parts?type=snow" className="hover:text-white transition-colors">Снегоходы</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Информация</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">О компании</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Доставка и оплата</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Гарантия</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Контакты</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4">Контакты</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  +7 (495) 123-45-67
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Пн-Пт: 9:00 - 20:00
                </li>
                <li className="flex items-center gap-2">
                  <Package className="h-4 w-4" />
                  Доставка по всей России
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            © 2025 ALL_PARTS. Все права защищены. Разработано с любовью к технике.
          </div>
        </div>
      </footer>
    </div>
  );
}