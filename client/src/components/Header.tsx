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
              {/* Logo with intense glow effect */}
              <Link href="/" data-testid="link-home">
                <div className="flex items-center gap-3 group">
                  <div className="flex items-center relative">
                    {/* Multiple glow layers for neon effect */}
                    <div className="absolute inset-0 bg-red-500 opacity-0 group-hover:opacity-50 blur-2xl transition-all duration-500 rounded-md animate-pulse"></div>
                    <div className="absolute inset-0 bg-red-600 opacity-0 group-hover:opacity-40 blur-xl transition-all duration-700 rounded-md"></div>
                    
                    <div className="relative bg-gradient-to-br from-red-600 via-red-500 to-red-700 px-4 py-2 rounded-l-md group-hover:from-red-400 group-hover:via-red-500 group-hover:to-red-600 transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-red-500/70 group-hover:scale-110 border-2 border-red-500/50 group-hover:border-red-400">
                      <span className="text-xl font-black text-white font-display tracking-wider drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">ALL</span>
                    </div>
                    <div className="relative bg-gradient-to-br from-gray-700 via-gray-800 to-gray-900 px-4 py-2 rounded-r-md group-hover:from-gray-600 group-hover:via-gray-700 group-hover:to-gray-800 transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-gray-700/50 group-hover:scale-110 border-2 border-gray-700/50 group-hover:border-gray-600">
                      <span className="text-xl font-black text-white font-display tracking-wider drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">PARTS</span>
                    </div>
                  </div>
                  <div className="hidden lg:flex items-center gap-1.5 text-xs text-gray-400 font-bold group-hover:text-red-400 transition-all duration-300 group-hover:scale-110">
                    <Zap className="h-4 w-4 group-hover:text-yellow-400 group-hover:drop-shadow-[0_0_8px_rgba(250,204,21,0.8)]" />
                    <span className="group-hover:drop-shadow-[0_0_4px_rgba(248,113,113,0.8)]">100% оригинал</span>
                  </div>
                </div>
              </Link>

              {/* Navigation with neon glow effects */}
              <nav className="hidden lg:flex items-center gap-2">
                <Link 
                  href="/" 
                  data-testid="link-brands" 
                  className="relative px-4 py-2.5 text-gray-300 hover:text-white font-bold text-sm rounded-lg transition-all duration-300 cursor-pointer group overflow-hidden border border-transparent hover:border-red-500/50"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-red-900/0 via-red-700/20 to-red-900/0 group-hover:opacity-100 opacity-0 transition-all duration-300"></span>
                  <span className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-red-500 via-red-400 to-red-600 group-hover:w-full transition-all duration-300 shadow-[0_0_10px_rgba(239,68,68,0.8)]"></span>
                  <span className="relative group-hover:drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]">КАТАЛОГ</span>
                </Link>
                <Link 
                  href="/parts?vehicleType=5" 
                  data-testid="link-moto" 
                  className="relative px-4 py-2.5 text-gray-300 hover:text-white font-bold text-sm rounded-lg transition-all duration-300 cursor-pointer group overflow-hidden border border-transparent hover:border-red-500/50"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-red-900/0 via-red-700/20 to-red-900/0 group-hover:opacity-100 opacity-0 transition-all duration-300"></span>
                  <span className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-red-500 via-red-400 to-red-600 group-hover:w-full transition-all duration-300 shadow-[0_0_10px_rgba(239,68,68,0.8)]"></span>
                  <span className="relative group-hover:drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]">МОТО</span>
                </Link>
                <Link 
                  href="/parts?vehicleType=6" 
                  data-testid="link-atv" 
                  className="relative px-4 py-2.5 text-gray-300 hover:text-white font-bold text-sm rounded-lg transition-all duration-300 cursor-pointer group overflow-hidden border border-transparent hover:border-red-500/50"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-red-900/0 via-red-700/20 to-red-900/0 group-hover:opacity-100 opacity-0 transition-all duration-300"></span>
                  <span className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-red-500 via-red-400 to-red-600 group-hover:w-full transition-all duration-300 shadow-[0_0_10px_rgba(239,68,68,0.8)]"></span>
                  <span className="relative group-hover:drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]">КВАДРО</span>
                </Link>
                <Link 
                  href="/parts?vehicleType=7" 
                  data-testid="link-water" 
                  className="relative px-4 py-2.5 text-gray-300 hover:text-white font-bold text-sm rounded-lg transition-all duration-300 cursor-pointer group overflow-hidden border border-transparent hover:border-red-500/50"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-red-900/0 via-red-700/20 to-red-900/0 group-hover:opacity-100 opacity-0 transition-all duration-300"></span>
                  <span className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-red-500 via-red-400 to-red-600 group-hover:w-full transition-all duration-300 shadow-[0_0_10px_rgba(239,68,68,0.8)]"></span>
                  <span className="relative group-hover:drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]">ВОДНАЯ ТЕХНИКА</span>
                </Link>
                <Link 
                  href="/parts?vehicleType=8" 
                  data-testid="link-snow" 
                  className="relative px-4 py-2.5 text-gray-300 hover:text-white font-bold text-sm rounded-lg transition-all duration-300 cursor-pointer group overflow-hidden border border-transparent hover:border-red-500/50"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-red-900/0 via-red-700/20 to-red-900/0 group-hover:opacity-100 opacity-0 transition-all duration-300"></span>
                  <span className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-red-500 via-red-400 to-red-600 group-hover:w-full transition-all duration-300 shadow-[0_0_10px_rgba(239,68,68,0.8)]"></span>
                  <span className="relative group-hover:drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]">СНЕГОХОДЫ</span>
                </Link>
                <Link 
                  href="/parts" 
                  data-testid="link-all-parts" 
                  className="relative px-5 py-2.5 bg-gradient-to-r from-red-600 via-red-500 to-red-600 hover:from-red-500 hover:via-red-400 hover:to-red-500 text-white font-black text-sm ml-2 rounded-lg transition-all duration-300 cursor-pointer inline-block group overflow-hidden shadow-[0_0_20px_rgba(239,68,68,0.5)] hover:shadow-[0_0_30px_rgba(239,68,68,0.8)] hover:scale-110 border-2 border-red-400/50 hover:border-red-300"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></span>
                  <span className="relative flex items-center gap-1.5 drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]">
                    <Zap className="h-4 w-4 animate-pulse" />
                    АКЦИИ
                  </span>
                </Link>
              </nav>
            </div>

            {/* Actions with neon glow */}
            <div className="flex items-center gap-3">
              <Link href="/parts" data-testid="link-search">
                <button
                  className="h-10 w-10 flex items-center justify-center text-gray-300 hover:text-white rounded-lg transition-all duration-300 relative group hover:bg-gradient-to-br hover:from-red-900/40 hover:to-red-800/40 hover:shadow-[0_0_20px_rgba(239,68,68,0.6)] hover:scale-125 border border-transparent hover:border-red-500/50"
                  data-testid="button-search"
                >
                  <Search className="h-5 w-5 group-hover:scale-125 transition-all group-hover:drop-shadow-[0_0_8px_rgba(239,68,68,1)]" />
                  <span className="absolute -bottom-7 left-1/2 transform -translate-x-1/2 text-[10px] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-red-400 font-bold drop-shadow-[0_0_4px_rgba(239,68,68,0.8)]">
                    Поиск
                  </span>
                </button>
              </Link>

              <Link href="/cart" data-testid="link-cart">
                <button className="h-10 w-10 flex items-center justify-center text-gray-300 hover:text-white rounded-lg transition-all duration-300 relative group hover:bg-gradient-to-br hover:from-red-900/40 hover:to-red-800/40 hover:shadow-[0_0_20px_rgba(239,68,68,0.6)] hover:scale-125 border border-transparent hover:border-red-500/50">
                  <ShoppingCart className="h-5 w-5 group-hover:scale-125 transition-all group-hover:drop-shadow-[0_0_8px_rgba(239,68,68,1)]" />
                  {cartItemCount > 0 && (
                    <Badge
                      className="absolute -right-1.5 -top-1.5 h-5 min-w-5 px-1.5 flex items-center justify-center text-[10px] bg-gradient-to-br from-red-500 via-red-600 to-red-700 text-white border-2 border-white font-black shadow-[0_0_15px_rgba(239,68,68,0.8)] animate-pulse"
                      data-testid="badge-cart-count"
                    >
                      {cartItemCount}
                    </Badge>
                  )}
                  <span className="absolute -bottom-7 left-1/2 transform -translate-x-1/2 text-[10px] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-red-400 font-bold drop-shadow-[0_0_4px_rgba(239,68,68,0.8)]">
                    Корзина
                  </span>
                </button>
              </Link>

              <div className="hover:scale-125 transition-all duration-300 hover:drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]">
                <ThemeToggle />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
