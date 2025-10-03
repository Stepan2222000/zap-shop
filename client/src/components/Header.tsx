import { Link } from "wouter";
import { ShoppingCart, Search, Menu, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import ThemeToggle from "@/components/ThemeToggle";

interface HeaderProps {
  cartItemCount?: number;
}

export default function Header({ cartItemCount = 0 }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-gray-900 text-gray-300 text-xs py-2 border-b border-gray-800">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <a href="tel:+74951234567" className="flex items-center gap-1 hover:text-white transition-colors">
                <Phone className="h-3 w-3" />
                +7 (495) 123-45-67
              </a>
              <div className="flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                Доставка по всей России
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span>Пн-Пт: 9:00-20:00</span>
              <span className="text-green-400 font-semibold">● Онлайн 24/7</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-black shadow-xl">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex h-16 items-center justify-between gap-4">
            <div className="flex items-center gap-8">
              {/* Logo */}
              <Link href="/" data-testid="link-home">
                <div className="flex items-center gap-3 group">
                  <div className="flex items-center">
                    <div className="bg-red-600 px-3 py-1.5 rounded-l-md group-hover:bg-red-700 transition-colors">
                      <span className="text-lg font-black text-white font-display">ALL</span>
                    </div>
                    <div className="bg-gray-800 px-3 py-1.5 rounded-r-md group-hover:bg-gray-700 transition-colors">
                      <span className="text-lg font-black text-white font-display">PARTS</span>
                    </div>
                  </div>
                  <div className="hidden lg:block text-xs text-gray-400 font-medium">
                    100% оригинал
                  </div>
                </div>
              </Link>

              {/* Navigation */}
              <nav className="hidden lg:flex items-center gap-1">
                <Link href="/" data-testid="link-brands">
                  <a className="px-4 py-2 text-gray-300 hover:bg-red-900/20 hover:text-white font-semibold text-sm rounded-md transition-colors cursor-pointer">
                    КАТАЛОГ
                  </a>
                </Link>
                <Link href="/parts?vehicleType=5" data-testid="link-moto">
                  <a className="px-4 py-2 text-gray-300 hover:bg-red-900/20 hover:text-white font-semibold text-sm rounded-md transition-colors cursor-pointer">
                    МОТО
                  </a>
                </Link>
                <Link href="/parts?vehicleType=6" data-testid="link-atv">
                  <a className="px-4 py-2 text-gray-300 hover:bg-red-900/20 hover:text-white font-semibold text-sm rounded-md transition-colors cursor-pointer">
                    КВАДРО
                  </a>
                </Link>
                <Link href="/parts?vehicleType=7" data-testid="link-water">
                  <a className="px-4 py-2 text-gray-300 hover:bg-red-900/20 hover:text-white font-semibold text-sm rounded-md transition-colors cursor-pointer">
                    ВОДНАЯ ТЕХНИКА
                  </a>
                </Link>
                <Link href="/parts?vehicleType=8" data-testid="link-snow">
                  <a className="px-4 py-2 text-gray-300 hover:bg-red-900/20 hover:text-white font-semibold text-sm rounded-md transition-colors cursor-pointer">
                    СНЕГОХОДЫ
                  </a>
                </Link>
                <Link href="/parts" data-testid="link-all-parts">
                  <a className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs ml-2 rounded-md transition-colors cursor-pointer inline-block">
                    АКЦИИ
                  </a>
                </Link>
              </nav>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <Link href="/parts" data-testid="link-search">
                <button
                  className="h-9 w-9 flex items-center justify-center text-gray-300 hover:bg-red-900/20 hover:text-white rounded-md transition-colors relative group"
                  data-testid="button-search"
                >
                  <Search className="h-5 w-5" />
                  <span className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-[9px] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    Поиск
                  </span>
                </button>
              </Link>

              <Link href="/cart" data-testid="link-cart">
                <button className="h-9 w-9 flex items-center justify-center text-gray-300 hover:bg-red-900/20 hover:text-white rounded-md transition-colors relative group">
                  <ShoppingCart className="h-5 w-5" />
                  {cartItemCount > 0 && (
                    <Badge
                      className="absolute -right-1 -top-1 h-4 min-w-4 px-1 flex items-center justify-center text-[9px] bg-gradient-to-r from-red-500 to-red-600 text-white border-0 font-bold"
                      data-testid="badge-cart-count"
                    >
                      {cartItemCount}
                    </Badge>
                  )}
                  <span className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-[9px] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    Корзина
                  </span>
                </button>
              </Link>

              <ThemeToggle />

              <Button
                variant="ghost"
                size="icon"
                className="text-gray-300 hover:bg-red-900/20 hover:text-white lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}