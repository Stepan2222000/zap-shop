import { Link } from "wouter";
import { ShoppingCart, Search, Phone, MapPin, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import ThemeToggle from "@/components/ThemeToggle";

interface HeaderProps {
  cartItemCount?: number;
}

export default function Header({ cartItemCount = 0 }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50">
      {/* Top Bar with animated gradient */}
      <div className="relative bg-gradient-to-r from-gray-900 via-red-950/20 to-gray-900 text-gray-300 text-xs py-2.5 border-b border-red-500/30 backdrop-blur-sm overflow-hidden">
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(239,68,68,0.1)_25%,rgba(239,68,68,0.1)_50%,transparent_50%,transparent_75%,rgba(239,68,68,0.1)_75%,rgba(239,68,68,0.1))] bg-[length:20px_20px] animate-[slide_20s_linear_infinite]"></div>
        </div>
        <div className="relative mx-auto max-w-7xl px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <a href="tel:+74951234567" className="flex items-center gap-1.5 hover:text-red-400 transition-all duration-300 group">
                <Phone className="h-3.5 w-3.5 group-hover:scale-110 transition-transform" />
                <span className="font-medium">+7 (495) 123-45-67</span>
              </a>
              <div className="flex items-center gap-1.5 text-gray-400">
                <MapPin className="h-3.5 w-3.5" />
                <span>Доставка по всей России</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-gray-400">Пн-Пт: 9:00-20:00</span>
              <div className="flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
                </span>
                <span className="text-green-400 font-bold">Онлайн 24/7</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header with gradient and glow */}
      <div className="relative bg-gradient-to-b from-black via-gray-900 to-black shadow-2xl border-b border-red-500/30 overflow-hidden">
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-red-950/20 to-transparent animate-[shimmer_3s_ease-in-out_infinite]"></div>
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-5 bg-[linear-gradient(rgba(239,68,68,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(239,68,68,0.1)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
        
        <div className="relative mx-auto max-w-7xl px-4">
          <div className="flex h-16 items-center justify-between gap-4">
            <div className="flex items-center gap-8">
              {/* Logo with glow effect */}
              <Link href="/" data-testid="link-home">
                <div className="flex items-center gap-3 group">
                  <div className="flex items-center relative">
                    {/* Glow effect */}
                    <div className="absolute inset-0 bg-red-600 opacity-0 group-hover:opacity-30 blur-xl transition-all duration-500 rounded-md"></div>
                    
                    <div className="relative bg-gradient-to-br from-red-600 to-red-700 px-3 py-1.5 rounded-l-md group-hover:from-red-500 group-hover:to-red-600 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-red-500/50 group-hover:scale-105">
                      <span className="text-lg font-black text-white font-display tracking-wide">ALL</span>
                    </div>
                    <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 px-3 py-1.5 rounded-r-md group-hover:from-gray-700 group-hover:to-gray-800 transition-all duration-300 group-hover:shadow-lg group-hover:scale-105">
                      <span className="text-lg font-black text-white font-display tracking-wide">PARTS</span>
                    </div>
                  </div>
                  <div className="hidden lg:flex items-center gap-1 text-xs text-gray-400 font-medium group-hover:text-red-400 transition-colors">
                    <Zap className="h-3 w-3" />
                    <span>100% оригинал</span>
                  </div>
                </div>
              </Link>

              {/* Navigation with improved hover effects */}
              <nav className="hidden lg:flex items-center gap-1">
                <Link 
                  href="/" 
                  data-testid="link-brands" 
                  className="relative px-4 py-2 text-gray-300 hover:text-white font-semibold text-sm rounded-md transition-all duration-300 cursor-pointer group overflow-hidden"
                >
                  <span className="absolute inset-0 bg-red-900/0 group-hover:bg-red-900/30 transition-all duration-300"></span>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 to-red-600 group-hover:w-full transition-all duration-300"></span>
                  <span className="relative">КАТАЛОГ</span>
                </Link>
                <Link 
                  href="/parts?vehicleType=5" 
                  data-testid="link-moto" 
                  className="relative px-4 py-2 text-gray-300 hover:text-white font-semibold text-sm rounded-md transition-all duration-300 cursor-pointer group overflow-hidden"
                >
                  <span className="absolute inset-0 bg-red-900/0 group-hover:bg-red-900/30 transition-all duration-300"></span>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 to-red-600 group-hover:w-full transition-all duration-300"></span>
                  <span className="relative">МОТО</span>
                </Link>
                <Link 
                  href="/parts?vehicleType=6" 
                  data-testid="link-atv" 
                  className="relative px-4 py-2 text-gray-300 hover:text-white font-semibold text-sm rounded-md transition-all duration-300 cursor-pointer group overflow-hidden"
                >
                  <span className="absolute inset-0 bg-red-900/0 group-hover:bg-red-900/30 transition-all duration-300"></span>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 to-red-600 group-hover:w-full transition-all duration-300"></span>
                  <span className="relative">КВАДРО</span>
                </Link>
                <Link 
                  href="/parts?vehicleType=7" 
                  data-testid="link-water" 
                  className="relative px-4 py-2 text-gray-300 hover:text-white font-semibold text-sm rounded-md transition-all duration-300 cursor-pointer group overflow-hidden"
                >
                  <span className="absolute inset-0 bg-red-900/0 group-hover:bg-red-900/30 transition-all duration-300"></span>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 to-red-600 group-hover:w-full transition-all duration-300"></span>
                  <span className="relative">ВОДНАЯ ТЕХНИКА</span>
                </Link>
                <Link 
                  href="/parts?vehicleType=8" 
                  data-testid="link-snow" 
                  className="relative px-4 py-2 text-gray-300 hover:text-white font-semibold text-sm rounded-md transition-all duration-300 cursor-pointer group overflow-hidden"
                >
                  <span className="absolute inset-0 bg-red-900/0 group-hover:bg-red-900/30 transition-all duration-300"></span>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 to-red-600 group-hover:w-full transition-all duration-300"></span>
                  <span className="relative">СНЕГОХОДЫ</span>
                </Link>
                <Link 
                  href="/parts" 
                  data-testid="link-all-parts" 
                  className="relative px-4 py-2 bg-gradient-to-r from-red-600 via-red-600 to-red-700 hover:from-red-500 hover:via-red-600 hover:to-red-700 text-white font-bold text-xs ml-2 rounded-md transition-all duration-300 cursor-pointer inline-block group overflow-hidden shadow-lg shadow-red-500/30 hover:shadow-red-500/50 hover:scale-105"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></span>
                  <span className="relative flex items-center gap-1">
                    <Zap className="h-3 w-3" />
                    АКЦИИ
                  </span>
                </Link>
              </nav>
            </div>

            {/* Actions with improved effects */}
            <div className="flex items-center gap-2">
              <Link href="/parts" data-testid="link-search">
                <button
                  className="h-9 w-9 flex items-center justify-center text-gray-300 hover:text-white rounded-md transition-all duration-300 relative group hover:bg-red-900/30 hover:shadow-lg hover:shadow-red-500/20 hover:scale-110"
                  data-testid="button-search"
                >
                  <Search className="h-5 w-5 group-hover:scale-110 transition-transform" />
                  <span className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-[9px] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-red-400 font-semibold">
                    Поиск
                  </span>
                </button>
              </Link>

              <Link href="/cart" data-testid="link-cart">
                <button className="h-9 w-9 flex items-center justify-center text-gray-300 hover:text-white rounded-md transition-all duration-300 relative group hover:bg-red-900/30 hover:shadow-lg hover:shadow-red-500/20 hover:scale-110">
                  <ShoppingCart className="h-5 w-5 group-hover:scale-110 transition-transform" />
                  {cartItemCount > 0 && (
                    <Badge
                      className="absolute -right-1 -top-1 h-4 min-w-4 px-1 flex items-center justify-center text-[9px] bg-gradient-to-r from-red-500 to-red-600 text-white border-0 font-bold shadow-lg shadow-red-500/50 animate-pulse"
                      data-testid="badge-cart-count"
                    >
                      {cartItemCount}
                    </Badge>
                  )}
                  <span className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-[9px] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-red-400 font-semibold">
                    Корзина
                  </span>
                </button>
              </Link>

              <div className="hover:scale-110 transition-transform duration-300">
                <ThemeToggle />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
