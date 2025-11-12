import { Link } from "wouter";
import { ShoppingCart, Search, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import ThemeToggle from "@/components/ThemeToggle";

interface HeaderProps {
  cartItemCount?: number;
}

export default function Header({ cartItemCount = 0 }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      {/* Top Bar - optional info bar */}
      <div className="hidden md:block border-b border-border">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="flex h-12 items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-6">
              <a href="tel:+74951234567" className="flex items-center gap-2 hover:text-foreground transition-colors">
                <Phone className="h-4 w-4" />
                <span>+7 (495) 123-45-67</span>
              </a>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>Доставка по всей России</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span>Пн-Пт: 9:00-20:00</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="flex h-14 sm:h-16 lg:h-18 items-center justify-between gap-2 sm:gap-4 lg:gap-6">
          <div className="flex items-center gap-3 sm:gap-6 lg:gap-8">
            {/* Logo */}
            <Link href="/" data-testid="link-home">
              <div className="flex items-center gap-2 group cursor-pointer">
                <span className="text-base sm:text-lg lg:text-xl font-semibold text-foreground whitespace-nowrap">
                  Smart<span className="text-primary hidden xs:inline">Recipe</span><span className="text-primary">Book</span>
                </span>
              </div>
            </Link>

            {/* Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              <Link href="/" data-testid="link-brands">
                <button className="px-4 py-2 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md transition-colors">
                  Каталог
                </button>
              </Link>
              <Link href="/parts?vehicleType=5" data-testid="link-moto">
                <button className="px-4 py-2 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md transition-colors">
                  Мото
                </button>
              </Link>
              <Link href="/parts?vehicleType=6" data-testid="link-atv">
                <button className="px-4 py-2 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md transition-colors">
                  Квадро
                </button>
              </Link>
              <Link href="/parts?vehicleType=7" data-testid="link-water">
                <button className="px-4 py-2 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md transition-colors">
                  Водная техника
                </button>
              </Link>
              <Link href="/parts?vehicleType=8" data-testid="link-snow">
                <button className="px-4 py-2 text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-accent rounded-md transition-colors">
                  Снегоходы
                </button>
              </Link>
              <Link href="/parts" data-testid="link-all-parts">
                <Button variant="default" size="sm" className="ml-2">
                  Акции
                </Button>
              </Link>
            </nav>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            <Link href="/parts" data-testid="link-search">
              <button
                className="h-9 w-9 sm:h-10 sm:w-10 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent rounded-md transition-colors"
                data-testid="button-search"
              >
                <Search className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            </Link>

            <Link href="/cart" data-testid="link-cart">
              <button className="h-9 w-9 sm:h-10 sm:w-10 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent rounded-md transition-colors relative">
                <ShoppingCart className="h-4 w-4 sm:h-5 sm:w-5" />
                {cartItemCount > 0 && (
                  <Badge
                    className="absolute -right-1 -top-1 h-4 min-w-4 sm:h-5 sm:min-w-5 px-1 sm:px-1.5 text-[10px] sm:text-xs"
                    data-testid="badge-cart-count"
                  >
                    {cartItemCount}
                  </Badge>
                )}
              </button>
            </Link>

            <div className="hidden sm:block">
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
