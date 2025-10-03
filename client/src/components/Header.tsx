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
      {/* Top Bar - minimal and refined */}
      <div className="relative bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-gray-400 text-xs py-1.5 border-b border-gray-700/50 backdrop-blur-sm overflow-hidden">
        {/* Subtle shimmer */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-red-500/5 to-transparent opacity-50"></div>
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

      {/* Main Header - clean and elegant */}
      <div className="relative bg-gradient-to-b from-gray-900 via-gray-900 to-black shadow-lg border-b border-gray-800/50 overflow-hidden">
        {/* Subtle radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(239,68,68,0.08)_0%,transparent_60%)]"></div>
        
        <div className="relative mx-auto max-w-7xl px-4">
          <div className="flex h-14 items-center justify-between gap-4">
            <div className="flex items-center gap-8">
              {/* Logo - refined and elegant */}
              <Link href="/" data-testid="link-home">
                <div className="flex items-center gap-2 group">
                  <div className="flex items-center relative transition-all duration-300">
                    {/* Subtle glow on hover */}
                    <div className="absolute inset-0 bg-red-500/20 opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500 rounded-md"></div>
                    
                    <div className="relative bg-gradient-to-br from-red-600 to-red-700 px-3 py-1.5 rounded-l-md group-hover:from-red-500 group-hover:to-red-600 transition-all duration-300 border border-red-500/30">
                      <span className="text-lg font-black text-white font-display tracking-wide">ALL</span>
                    </div>
                    <div className="relative bg-gradient-to-br from-gray-700 to-gray-800 px-3 py-1.5 rounded-r-md group-hover:from-gray-600 group-hover:to-gray-700 transition-all duration-300 border border-gray-600/30">
                      <span className="text-lg font-black text-white font-display tracking-wide">PARTS</span>
                    </div>
                  </div>
                  <div className="hidden lg:flex items-center gap-1.5 text-xs text-gray-400 font-medium group-hover:text-red-400 transition-colors duration-300">
                    <Zap className="h-3.5 w-3.5" />
                    <span>100% оригинал</span>
                  </div>
                </div>
              </Link>

              {/* Navigation - clean and minimal */}
              <nav className="hidden lg:flex items-center gap-1">
                <Link 
                  href="/" 
                  data-testid="link-brands" 
                  className="relative px-3 py-2 text-gray-300 hover:text-white text-sm font-semibold rounded-md transition-all duration-200 cursor-pointer group"
                >
                  <span className="absolute inset-0 bg-red-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-md"></span>
                  <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-red-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></span>
                  <span className="relative">КАТАЛОГ</span>
                </Link>
                <Link 
                  href="/parts?vehicleType=5" 
                  data-testid="link-moto" 
                  className="relative px-3 py-2 text-gray-300 hover:text-white text-sm font-semibold rounded-md transition-all duration-200 cursor-pointer group"
                >
                  <span className="absolute inset-0 bg-red-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-md"></span>
                  <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-red-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></span>
                  <span className="relative">МОТО</span>
                </Link>
                <Link 
                  href="/parts?vehicleType=6" 
                  data-testid="link-atv" 
                  className="relative px-3 py-2 text-gray-300 hover:text-white text-sm font-semibold rounded-md transition-all duration-200 cursor-pointer group"
                >
                  <span className="absolute inset-0 bg-red-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-md"></span>
                  <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-red-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></span>
                  <span className="relative">КВАДРО</span>
                </Link>
                <Link 
                  href="/parts?vehicleType=7" 
                  data-testid="link-water" 
                  className="relative px-3 py-2 text-gray-300 hover:text-white text-sm font-semibold rounded-md transition-all duration-200 cursor-pointer group"
                >
                  <span className="absolute inset-0 bg-red-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-md"></span>
                  <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-red-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></span>
                  <span className="relative">ВОДНАЯ ТЕХНИКА</span>
                </Link>
                <Link 
                  href="/parts?vehicleType=8" 
                  data-testid="link-snow" 
                  className="relative px-3 py-2 text-gray-300 hover:text-white text-sm font-semibold rounded-md transition-all duration-200 cursor-pointer group"
                >
                  <span className="absolute inset-0 bg-red-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-md"></span>
                  <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-red-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></span>
                  <span className="relative">СНЕГОХОДЫ</span>
                </Link>
                <Link 
                  href="/parts" 
                  data-testid="link-all-parts" 
                  className="relative px-4 py-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white text-sm font-bold ml-2 rounded-md transition-all duration-200 cursor-pointer inline-block group"
                >
                  <span className="relative flex items-center gap-1.5">
                    <Zap className="h-3.5 w-3.5" />
                    АКЦИИ
                  </span>
                </Link>
              </nav>
            </div>

            {/* Actions - clean and minimal */}
            <div className="flex items-center gap-2">
              <Link href="/parts" data-testid="link-search">
                <button
                  className="h-9 w-9 flex items-center justify-center text-gray-400 hover:text-white rounded-md transition-all duration-200 hover:bg-gray-800/50"
                  data-testid="button-search"
                >
                  <Search className="h-4.5 w-4.5" />
                </button>
              </Link>

              <Link href="/cart" data-testid="link-cart">
                <button className="h-9 w-9 flex items-center justify-center text-gray-400 hover:text-white rounded-md transition-all duration-200 hover:bg-gray-800/50 relative">
                  <ShoppingCart className="h-4.5 w-4.5" />
                  {cartItemCount > 0 && (
                    <Badge
                      className="absolute -right-1 -top-1 h-4.5 min-w-4.5 px-1 text-[10px] bg-red-600 text-white border border-gray-900"
                      data-testid="badge-cart-count"
                    >
                      {cartItemCount}
                    </Badge>
                  )}
                </button>
              </Link>

              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
