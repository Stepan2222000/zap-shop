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
      {/* Top Bar with radial gradient and particles */}
      <div className="relative bg-gradient-to-r from-gray-950 via-red-900/30 to-gray-950 text-gray-200 text-xs py-3 border-b border-red-400/40 backdrop-blur-md overflow-hidden shadow-[inset_0_1px_0_0_rgba(239,68,68,0.3)]">
        {/* Animated particles */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-[10%] w-1 h-1 bg-red-400 rounded-full animate-ping" style={{ animationDuration: '3s' }}></div>
          <div className="absolute top-0 left-[30%] w-1 h-1 bg-red-500 rounded-full animate-ping" style={{ animationDuration: '4s', animationDelay: '1s' }}></div>
          <div className="absolute top-0 left-[50%] w-1 h-1 bg-red-400 rounded-full animate-ping" style={{ animationDuration: '3.5s', animationDelay: '0.5s' }}></div>
          <div className="absolute top-0 left-[70%] w-1 h-1 bg-red-500 rounded-full animate-ping" style={{ animationDuration: '4.5s', animationDelay: '1.5s' }}></div>
          <div className="absolute top-0 left-[90%] w-1 h-1 bg-red-400 rounded-full animate-ping" style={{ animationDuration: '3.2s', animationDelay: '0.8s' }}></div>
        </div>
        {/* Animated diagonal lines */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(239,68,68,0.2)_25%,rgba(239,68,68,0.2)_50%,transparent_50%,transparent_75%,rgba(239,68,68,0.2)_75%,rgba(239,68,68,0.2))] bg-[length:30px_30px] animate-[slide_15s_linear_infinite]"></div>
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

      {/* Main Header with radial burst and 3D effects */}
      <div className="relative bg-gradient-to-br from-black via-gray-900 to-black shadow-[0_8px_32px_rgba(239,68,68,0.3)] border-b border-red-400/40 overflow-hidden">
        {/* Radial burst from center */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(239,68,68,0.15)_0%,transparent_70%)] opacity-60"></div>
        
        {/* Multiple shimmer layers */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-red-400/10 to-transparent animate-[shimmer_3s_ease-in-out_infinite]"></div>
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-orange-400/5 to-transparent animate-[shimmer_4s_ease-in-out_infinite] delay-1000"></div>
        
        {/* Hexagonal pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[linear-gradient(30deg,rgba(239,68,68,0.15)_12%,transparent_12.5%,transparent_87%,rgba(239,68,68,0.15)_87.5%,rgba(239,68,68,0.15)),linear-gradient(150deg,rgba(239,68,68,0.15)_12%,transparent_12.5%,transparent_87%,rgba(239,68,68,0.15)_87.5%,rgba(239,68,68,0.15)),linear-gradient(30deg,rgba(239,68,68,0.15)_12%,transparent_12.5%,transparent_87%,rgba(239,68,68,0.15)_87.5%,rgba(239,68,68,0.15)),linear-gradient(150deg,rgba(239,68,68,0.15)_12%,transparent_12.5%,transparent_87%,rgba(239,68,68,0.15)_87.5%,rgba(239,68,68,0.15))] bg-[length:80px_140px] bg-[position:0_0,0_0,40px_70px,40px_70px]"></div>
        </div>
        
        <div className="relative mx-auto max-w-7xl px-4">
          <div className="flex h-16 items-center justify-between gap-4">
            <div className="flex items-center gap-8">
              {/* Logo with 3D transform and intense effects */}
              <Link href="/" data-testid="link-home">
                <div className="flex items-center gap-3 group perspective-1000">
                  <div className="flex items-center relative transform-gpu transition-all duration-500 group-hover:[transform:rotateY(5deg)_scale(1.15)]">
                    {/* Triple glow layers */}
                    <div className="absolute -inset-4 bg-red-500 opacity-0 group-hover:opacity-60 blur-3xl transition-all duration-500 rounded-lg"></div>
                    <div className="absolute -inset-2 bg-red-600 opacity-0 group-hover:opacity-50 blur-2xl transition-all duration-700 rounded-lg animate-pulse"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-orange-500 opacity-0 group-hover:opacity-30 blur-xl transition-all duration-300"></div>
                    
                    <div className="relative bg-gradient-to-br from-red-500 via-red-600 to-red-700 px-5 py-2.5 rounded-l-lg group-hover:from-red-400 group-hover:via-red-500 group-hover:to-red-600 transition-all duration-300 group-hover:shadow-[0_0_40px_rgba(239,68,68,0.9)] border-2 border-red-400/60 group-hover:border-red-300 shadow-[0_0_20px_rgba(239,68,68,0.5)]">
                      <span className="text-2xl font-black text-white font-display tracking-wider drop-shadow-[0_0_12px_rgba(255,255,255,0.8)] group-hover:drop-shadow-[0_0_16px_rgba(255,255,255,1)]">ALL</span>
                    </div>
                    <div className="relative bg-gradient-to-br from-gray-600 via-gray-700 to-gray-900 px-5 py-2.5 rounded-r-lg group-hover:from-gray-500 group-hover:via-gray-600 group-hover:to-gray-800 transition-all duration-300 group-hover:shadow-[0_0_40px_rgba(107,114,128,0.9)] border-2 border-gray-600/60 group-hover:border-gray-500 shadow-[0_0_20px_rgba(107,114,128,0.4)]">
                      <span className="text-2xl font-black text-white font-display tracking-wider drop-shadow-[0_0_12px_rgba(255,255,255,0.8)] group-hover:drop-shadow-[0_0_16px_rgba(255,255,255,1)]">PARTS</span>
                    </div>
                  </div>
                  <div className="hidden lg:flex items-center gap-2 text-sm text-gray-300 font-bold group-hover:text-red-400 transition-all duration-300 group-hover:scale-125 group-hover:[transform:translateY(-2px)]">
                    <Zap className="h-5 w-5 group-hover:text-yellow-300 group-hover:drop-shadow-[0_0_12px_rgba(250,204,21,1)] transition-all animate-pulse" />
                    <span className="group-hover:drop-shadow-[0_0_8px_rgba(239,68,68,1)] tracking-wide">100% оригинал</span>
                  </div>
                </div>
              </Link>

              {/* Navigation with 3D effects and intense glow */}
              <nav className="hidden lg:flex items-center gap-2">
                <Link 
                  href="/" 
                  data-testid="link-brands" 
                  className="relative px-5 py-3 text-gray-200 hover:text-white font-black text-sm rounded-lg transition-all duration-300 cursor-pointer group overflow-hidden border-2 border-transparent hover:border-red-400/70 transform-gpu hover:[transform:translateY(-3px)_scale(1.05)] shadow-lg hover:shadow-[0_8px_32px_rgba(239,68,68,0.4)]"
                >
                  <span className="absolute inset-0 bg-gradient-to-br from-red-900/0 via-red-600/30 to-red-900/0 group-hover:opacity-100 opacity-0 transition-all duration-300"></span>
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-red-400/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></span>
                  <span className="absolute bottom-0 left-0 w-0 h-1.5 bg-gradient-to-r from-red-500 via-orange-400 to-red-600 group-hover:w-full transition-all duration-300 shadow-[0_0_15px_rgba(239,68,68,1)] rounded-full"></span>
                  <span className="relative group-hover:drop-shadow-[0_0_12px_rgba(239,68,68,1)] tracking-wide">КАТАЛОГ</span>
                </Link>
                <Link 
                  href="/parts?vehicleType=5" 
                  data-testid="link-moto" 
                  className="relative px-5 py-3 text-gray-200 hover:text-white font-black text-sm rounded-lg transition-all duration-300 cursor-pointer group overflow-hidden border-2 border-transparent hover:border-red-400/70 transform-gpu hover:[transform:translateY(-3px)_scale(1.05)] shadow-lg hover:shadow-[0_8px_32px_rgba(239,68,68,0.4)]"
                >
                  <span className="absolute inset-0 bg-gradient-to-br from-red-900/0 via-red-600/30 to-red-900/0 group-hover:opacity-100 opacity-0 transition-all duration-300"></span>
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-red-400/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></span>
                  <span className="absolute bottom-0 left-0 w-0 h-1.5 bg-gradient-to-r from-red-500 via-orange-400 to-red-600 group-hover:w-full transition-all duration-300 shadow-[0_0_15px_rgba(239,68,68,1)] rounded-full"></span>
                  <span className="relative group-hover:drop-shadow-[0_0_12px_rgba(239,68,68,1)] tracking-wide">МОТО</span>
                </Link>
                <Link 
                  href="/parts?vehicleType=6" 
                  data-testid="link-atv" 
                  className="relative px-5 py-3 text-gray-200 hover:text-white font-black text-sm rounded-lg transition-all duration-300 cursor-pointer group overflow-hidden border-2 border-transparent hover:border-red-400/70 transform-gpu hover:[transform:translateY(-3px)_scale(1.05)] shadow-lg hover:shadow-[0_8px_32px_rgba(239,68,68,0.4)]"
                >
                  <span className="absolute inset-0 bg-gradient-to-br from-red-900/0 via-red-600/30 to-red-900/0 group-hover:opacity-100 opacity-0 transition-all duration-300"></span>
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-red-400/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></span>
                  <span className="absolute bottom-0 left-0 w-0 h-1.5 bg-gradient-to-r from-red-500 via-orange-400 to-red-600 group-hover:w-full transition-all duration-300 shadow-[0_0_15px_rgba(239,68,68,1)] rounded-full"></span>
                  <span className="relative group-hover:drop-shadow-[0_0_12px_rgba(239,68,68,1)] tracking-wide">КВАДРО</span>
                </Link>
                <Link 
                  href="/parts?vehicleType=7" 
                  data-testid="link-water" 
                  className="relative px-5 py-3 text-gray-200 hover:text-white font-black text-sm rounded-lg transition-all duration-300 cursor-pointer group overflow-hidden border-2 border-transparent hover:border-red-400/70 transform-gpu hover:[transform:translateY(-3px)_scale(1.05)] shadow-lg hover:shadow-[0_8px_32px_rgba(239,68,68,0.4)]"
                >
                  <span className="absolute inset-0 bg-gradient-to-br from-red-900/0 via-red-600/30 to-red-900/0 group-hover:opacity-100 opacity-0 transition-all duration-300"></span>
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-red-400/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></span>
                  <span className="absolute bottom-0 left-0 w-0 h-1.5 bg-gradient-to-r from-red-500 via-orange-400 to-red-600 group-hover:w-full transition-all duration-300 shadow-[0_0_15px_rgba(239,68,68,1)] rounded-full"></span>
                  <span className="relative group-hover:drop-shadow-[0_0_12px_rgba(239,68,68,1)] tracking-wide">ВОДНАЯ ТЕХНИКА</span>
                </Link>
                <Link 
                  href="/parts?vehicleType=8" 
                  data-testid="link-snow" 
                  className="relative px-5 py-3 text-gray-200 hover:text-white font-black text-sm rounded-lg transition-all duration-300 cursor-pointer group overflow-hidden border-2 border-transparent hover:border-red-400/70 transform-gpu hover:[transform:translateY(-3px)_scale(1.05)] shadow-lg hover:shadow-[0_8px_32px_rgba(239,68,68,0.4)]"
                >
                  <span className="absolute inset-0 bg-gradient-to-br from-red-900/0 via-red-600/30 to-red-900/0 group-hover:opacity-100 opacity-0 transition-all duration-300"></span>
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-red-400/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></span>
                  <span className="absolute bottom-0 left-0 w-0 h-1.5 bg-gradient-to-r from-red-500 via-orange-400 to-red-600 group-hover:w-full transition-all duration-300 shadow-[0_0_15px_rgba(239,68,68,1)] rounded-full"></span>
                  <span className="relative group-hover:drop-shadow-[0_0_12px_rgba(239,68,68,1)] tracking-wide">СНЕГОХОДЫ</span>
                </Link>
                <Link 
                  href="/parts" 
                  data-testid="link-all-parts" 
                  className="relative px-6 py-3 bg-gradient-to-r from-red-500 via-orange-500 to-red-600 hover:from-red-400 hover:via-orange-400 hover:to-red-500 text-white font-black text-base ml-3 rounded-lg transition-all duration-300 cursor-pointer inline-block group overflow-hidden shadow-[0_0_30px_rgba(239,68,68,0.7)] hover:shadow-[0_0_50px_rgba(239,68,68,1)] hover:scale-125 hover:[transform:translateY(-5px)_scale(1.25)] border-3 border-yellow-400/60 hover:border-yellow-300 animate-pulse"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/50 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-400"></span>
                  <span className="relative flex items-center gap-2 drop-shadow-[0_0_16px_rgba(255,255,255,1)] tracking-wider">
                    <Zap className="h-5 w-5 animate-pulse" />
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
