import { useState } from "react";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import BrandCard from "@/components/BrandCard";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ChevronRight, Truck, Shield, CreditCard } from "lucide-react";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  const brands = [
    { name: "Yamaha", slug: "yamaha" },
    { name: "Honda", slug: "honda" },
    { name: "Sea-Doo", slug: "sea-doo" },
    { name: "Polaris", slug: "polaris" },
    { name: "Kawasaki", slug: "kawasaki" },
    { name: "Suzuki", slug: "suzuki" },
    { name: "Can-Am", slug: "can-am" },
    { name: "Arctic Cat", slug: "arctic-cat" },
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
    },
  ];

  const handleSearch = (value: string) => {
    console.log("Search:", value);
    window.location.href = `/parts?search=${encodeURIComponent(value)}`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header cartItemCount={0} />
      
      {/* Hero Section with Search */}
      <section className="bg-black relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 to-black/50" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 md:py-20">
          <div className="text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold text-white">
              ЗАПЧАСТИ ДЛЯ ВСЕЙ ТЕХНИКИ
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Оригинальные запчасти и аксессуары для мото, квадро, водной и авто техники
            </p>
            
            <div className="max-w-3xl mx-auto">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                onSearch={handleSearch}
                variant="dark"
                placeholder="Поиск по артикулу или названию запчасти"
              />
            </div>

            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <Link href="/parts?category=engine">
                <Button variant="outline" className="bg-white/10 text-white border-white/30 hover:bg-white/20">
                  Двигатель
                </Button>
              </Link>
              <Link href="/parts?category=suspension">
                <Button variant="outline" className="bg-white/10 text-white border-white/30 hover:bg-white/20">
                  Подвеска
                </Button>
              </Link>
              <Link href="/parts?category=brakes">
                <Button variant="outline" className="bg-white/10 text-white border-white/30 hover:bg-white/20">
                  Тормоза
                </Button>
              </Link>
              <Link href="/parts?category=electrical">
                <Button variant="outline" className="bg-white/10 text-white border-white/30 hover:bg-white/20">
                  Электрика
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-12 bg-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">ВЫБЕРИТЕ БРЕНД</h2>
            <Link href="/parts">
              <Button className="bg-red-600 hover:bg-red-700 text-white">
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
      <section className="py-12 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">ГОРЯЧИЕ ПРЕДЛОЖЕНИЯ</h2>
            <Link href="/parts?sort=discount">
              <Button variant="outline">
                Все акции
                <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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

      {/* Trust Badges */}
      <section className="py-12 bg-black text-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">БЫСТРАЯ ДОСТАВКА</h3>
              <p className="text-gray-400">Доставка по всей России от 2 дней</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">ГАРАНТИЯ КАЧЕСТВА</h3>
              <p className="text-gray-400">Только оригинальные запчасти</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CreditCard className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">УДОБНАЯ ОПЛАТА</h3>
              <p className="text-gray-400">Все способы оплаты</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <p>© 2025 ALL_PARTS. Все права защищены.</p>
        </div>
      </footer>
    </div>
  );
}