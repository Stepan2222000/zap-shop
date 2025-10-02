import { Link } from "wouter";
import { ShoppingCart, Search, User, Menu, Phone, Heart, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface HeaderProps {
  cartItemCount?: number;
  onSearchClick?: () => void;
}

export default function Header({ cartItemCount = 0, onSearchClick }: HeaderProps) {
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
                <div className="flex items-center gap-2 group">
                  <div className="bg-red-600 px-4 py-2 rounded-md relative overflow-hidden group-hover:bg-red-700 transition-colors">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                    <span className="relative text-xl font-black text-white tracking-tight font-display">
                      ALL<span className="text-yellow-400">_</span>PARTS
                    </span>
                  </div>
                  <div className="hidden lg:block">
                    <div className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">
                      Оригинал
                    </div>
                  </div>
                </div>
              </Link>

              {/* Navigation */}
              <nav className="hidden lg:flex items-center gap-1">
                <Link href="/" data-testid="link-brands">
                  <Button variant="ghost" className="text-gray-300 hover:bg-red-900/20 hover:text-white font-semibold text-sm">
                    КАТАЛОГ
                  </Button>
                </Link>
                <Button variant="ghost" className="text-gray-300 hover:bg-red-900/20 hover:text-white font-semibold text-sm">
                  МОТО
                </Button>
                <Button variant="ghost" className="text-gray-300 hover:bg-red-900/20 hover:text-white font-semibold text-sm">
                  КВАДРО
                </Button>
                <Button variant="ghost" className="text-gray-300 hover:bg-red-900/20 hover:text-white font-semibold text-sm">
                  ВОДНАЯ ТЕХНИКА
                </Button>
                <Button variant="ghost" className="text-gray-300 hover:bg-red-900/20 hover:text-white font-semibold text-sm">
                  СНЕГОХОДЫ
                </Button>
                <Link href="/parts" data-testid="link-all-parts">
                  <Button className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs ml-2">
                    АКЦИИ
                  </Button>
                </Link>
              </nav>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={onSearchClick}
                className="text-gray-300 hover:bg-red-900/20 hover:text-white relative group"
                data-testid="button-search"
              >
                <Search className="h-5 w-5" />
                <span className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-[9px] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  Поиск
                </span>
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="text-gray-300 hover:bg-red-900/20 hover:text-white relative group"
              >
                <Heart className="h-5 w-5" />
                <span className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-[9px] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  Избранное
                </span>
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="text-gray-300 hover:bg-red-900/20 hover:text-white relative group"
              >
                <User className="h-5 w-5" />
                <span className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-[9px] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  Профиль
                </span>
              </Button>

              <Link href="/cart" data-testid="link-cart">
                <Button variant="ghost" size="icon" className="relative text-gray-300 hover:bg-red-900/20 hover:text-white group">
                  <ShoppingCart className="h-5 w-5" />
                  {cartItemCount > 0 && (
                    <Badge
                      className="absolute -right-2 -top-2 h-5 min-w-5 px-1 flex items-center justify-center text-[10px] bg-gradient-to-r from-red-500 to-red-600 text-white border-0 font-bold animate-pulse"
                      data-testid="badge-cart-count"
                    >
                      {cartItemCount}
                    </Badge>
                  )}
                  <span className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-[9px] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    Корзина
                  </span>
                </Button>
              </Link>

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