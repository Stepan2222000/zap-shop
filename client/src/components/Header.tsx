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
                <div className="group relative flex items-center gap-2">
                  {/* Hexagon Icon */}
                  <div className="relative">
                    <svg width="40" height="40" viewBox="0 0 40 40" className="drop-shadow-lg">
                      <defs>
                        <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#FF0000" />
                          <stop offset="50%" stopColor="#FF4444" />
                          <stop offset="100%" stopColor="#FF6666" />
                        </linearGradient>
                      </defs>
                      <path d="M20 2 L35 11 L35 29 L20 38 L5 29 L5 11 Z" fill="url(#logoGrad)" stroke="#FFD700" strokeWidth="2" />
                      <text x="20" y="26" textAnchor="middle" fill="white" fontSize="18" fontWeight="900" fontFamily="Oswald">AP</text>
                    </svg>
                  </div>
                  {/* Text */}
                  <div className="flex flex-col leading-none">
                    <span className="text-2xl font-black text-white tracking-tight font-display" style={{textShadow: '2px 2px 4px rgba(0,0,0,0.5)'}}>
                      ALL<span className="text-red-500">_</span><span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">PARTS</span>
                    </span>
                    <span className="text-[8px] text-yellow-400 font-bold tracking-wider uppercase mt-0.5">оригинальные запчасти</span>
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