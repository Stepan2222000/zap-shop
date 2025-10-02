import { useState } from "react";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import BrandCard from "@/components/BrandCard";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ChevronRight, Truck, Shield, CreditCard, Zap, Phone, Award, Package } from "lucide-react";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  const brands = [
    { name: "Yamaha", slug: "yamaha", productCount: 234 },
    { name: "Honda", slug: "honda", productCount: 189 },
    { name: "Sea-Doo", slug: "sea-doo", productCount: 156 },
    { name: "Polaris", slug: "polaris", productCount: 145 },
    { name: "Kawasaki", slug: "kawasaki", productCount: 178 },
    { name: "Suzuki", slug: "suzuki", productCount: 167 },
    { name: "Can-Am", slug: "can-am", productCount: 98 },
    { name: "Arctic Cat", slug: "arctic-cat", productCount: 87 },
  ];

  const featuredProducts = [
    {
      id: "1",
      slug: "yamaha-filter-278003041",
      name: "Масляный фильтр Yamaha для двигателя YZF-R1",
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
      name: "Тормозные колодки Honda CBR задние",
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
      name: "Ремень вариатора Polaris усиленный",
      brand: "Polaris",
      sku: "3211154",
      priceCurrentRub: 5800,
      priceOldRub: 6900,
      inStock: true,
      dealType: null,
      rating: 4.9,
    },
    {
      id: "4",
      slug: "sea-doo-impeller",
      name: "Импеллер Sea-Doo GTX 260",
      brand: "Sea-Doo",
      sku: "267000636",
      priceCurrentRub: 12500,
      priceOldRub: 14000,
      inStock: true,
      dealType: "hot" as const,
      rating: 5.0,
    },
  ];

  const handleSearch = (value: string) => {
    console.log("Search:", value);
    window.location.href = `/parts?search=${encodeURIComponent(value)}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <Header cartItemCount={0} />
      
      {/* Hero Section with Search */}
      <section className="relative overflow-hidden bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%239C92AC" fill-opacity="0.05"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-10" />
          <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 via-transparent to-red-900/20" />
        </div>
        
        <div className="relative mx-auto max-w-7xl px-4 py-16 md:py-24">
          <div className="text-center space-y-6">
            <div className="inline-flex items-center gap-2 bg-red-600/20 backdrop-blur-sm border border-red-500/30 px-4 py-2 rounded-full mb-4">
              <Zap className="h-4 w-4 text-yellow-400" />
              <span className="text-sm font-semibold text-white">БЫСТРАЯ ДОСТАВКА ПО ВСЕЙ РОССИИ</span>
            </div>
            
            <h1 className="text-4xl md:text-7xl font-black text-white bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              ЗАПЧАСТИ ДЛЯ<br/>
              <span className="text-red-500">ВСЕЙ ТЕХНИКИ</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Оригинальные запчасти и аксессуары для мото, квадро, водной и авто техники
            </p>
            
            <div className="max-w-3xl mx-auto">
              <div className="relative">
                <SearchBar
                  value={searchQuery}
                  onChange={setSearchQuery}
                  onSearch={handleSearch}
                  variant="dark"
                  placeholder="Поиск по артикулу или названию запчасти"
                />
                <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-red-800 rounded-lg blur opacity-30" />
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-2 pt-4">
              {["Двигатель", "Подвеска", "Тормоза", "Электрика", "Фильтры", "Масла"].map((category) => (
                <Link key={category} href={`/parts?category=${category.toLowerCase()}`}>
                  <Button 
                    variant="outline" 
                    className="bg-white/5 backdrop-blur-sm text-white border-white/20 hover:bg-white/10 hover:border-white/30 transition-all duration-300"
                  >
                    {category}
                  </Button>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="bg-white border-b">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="space-y-1">
              <div className="text-3xl font-bold text-red-600">50,000+</div>
              <div className="text-sm text-gray-600">Товаров в каталоге</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-red-600">24/7</div>
              <div className="text-sm text-gray-600">Поддержка клиентов</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-red-600">2 дня</div>
              <div className="text-sm text-gray-600">Средняя доставка</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-red-600">100%</div>
              <div className="text-sm text-gray-600">Оригинальные запчасти</div>
            </div>
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-12 bg-gradient-to-b from-white to-gray-50">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-black text-gray-900">ВЫБЕРИТЕ БРЕНД</h2>
              <p className="text-gray-600 mt-1">Работаем только с проверенными производителями</p>
            </div>
            <Link href="/parts">
              <Button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white shadow-lg hover:shadow-xl transition-all duration-300">
                Все запчасти
                <ChevronRight className="ml-1 h-4 w-4" />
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
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-black text-gray-900 flex items-center gap-2">
                <span className="text-4xl">🔥</span>
                ГОРЯЧИЕ ПРЕДЛОЖЕНИЯ
              </h2>
              <p className="text-gray-600 mt-1">Успейте купить по выгодной цене</p>
            </div>
            <Link href="/parts?sort=discount">
              <Button variant="outline" className="border-red-200 hover:bg-red-50">
                Все акции
                <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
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

      {/* Categories Section */}
      <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-3xl font-black text-gray-900 mb-8">ПОПУЛЯРНЫЕ КАТЕГОРИИ</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {[
              { name: "Масла", icon: "🛢️", color: "from-amber-500 to-amber-600" },
              { name: "Фильтры", icon: "🔧", color: "from-blue-500 to-blue-600" },
              { name: "Тормоза", icon: "🛑", color: "from-red-500 to-red-600" },
              { name: "Свечи", icon: "⚡", color: "from-yellow-500 to-yellow-600" },
              { name: "Ремни", icon: "⚙️", color: "from-gray-500 to-gray-600" },
              { name: "Подвеска", icon: "🏍️", color: "from-green-500 to-green-600" },
              { name: "Электрика", icon: "🔌", color: "from-purple-500 to-purple-600" },
              { name: "Шины", icon: "⭕", color: "from-black to-gray-800" },
            ].map((cat) => (
              <Link key={cat.name} href={`/parts?category=${cat.name.toLowerCase()}`}>
                <div className={`bg-gradient-to-br ${cat.color} p-4 rounded-lg text-white text-center hover:scale-105 transition-transform duration-300 cursor-pointer shadow-lg hover:shadow-xl`}>
                  <div className="text-2xl mb-2">{cat.icon}</div>
                  <div className="text-sm font-semibold">{cat.name}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%239C92AC" fill-opacity="0.03"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-10" />
        <div className="relative mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl group-hover:scale-110 transition-transform duration-300">
                <Truck className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-2">БЫСТРАЯ ДОСТАВКА</h3>
              <p className="text-gray-400 text-sm">Доставка по всей России от 2 дней</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl group-hover:scale-110 transition-transform duration-300">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-2">ГАРАНТИЯ КАЧЕСТВА</h3>
              <p className="text-gray-400 text-sm">Только оригинальные запчасти</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl group-hover:scale-110 transition-transform duration-300">
                <Phone className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-2">ПОДДЕРЖКА 24/7</h3>
              <p className="text-gray-400 text-sm">Консультация специалистов</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl group-hover:scale-110 transition-transform duration-300">
                <CreditCard className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-2">УДОБНАЯ ОПЛАТА</h3>
              <p className="text-gray-400 text-sm">Все способы оплаты</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-black text-gray-400 py-8 border-t border-gray-800">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <div className="text-2xl font-bold text-white mb-2">
            <span className="bg-red-600 px-3 py-1 inline-block italic">ALL_PARTS</span>
          </div>
          <p className="text-sm">© 2025 ALL_PARTS. Все права защищены.</p>
        </div>
      </footer>
    </div>
  );
}