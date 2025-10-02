import { useState } from "react";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import BrandCard from "@/components/BrandCard";
import TrustBadges from "@/components/TrustBadges";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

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

  const handleSearch = (value: string) => {
    console.log("Search:", value);
    window.location.href = `/parts?search=${encodeURIComponent(value)}`;
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header cartItemCount={0} />

      <main className="flex-1">
        <section className="py-12 md:py-20">
          <div className="mx-auto max-w-7xl px-4">
            <div className="text-center space-y-6 mb-12">
              <h1 className="text-3xl md:text-5xl font-bold text-foreground">
                Запчасти для вашей техники
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Оригинальные запчасти для мото, квадро, водной и авто техники
              </p>
              
              <div className="flex justify-center">
                <SearchBar
                  value={searchQuery}
                  onChange={setSearchQuery}
                  onSearch={handleSearch}
                />
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold">Выберите бренд</h2>
                <Link href="/parts">
                  <Button variant="outline" data-testid="button-all-parts">
                    Все запчасти
                  </Button>
                </Link>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {brands.map((brand) => (
                  <BrandCard key={brand.slug} name={brand.name} slug={brand.slug} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 bg-muted/30">
          <div className="mx-auto max-w-7xl px-4">
            <TrustBadges />
          </div>
        </section>
      </main>

      <footer className="border-t py-8">
        <div className="mx-auto max-w-7xl px-4 text-center text-sm text-muted-foreground">
          © 2025 Запчасти.ру. Все права защищены.
        </div>
      </footer>
    </div>
  );
}
