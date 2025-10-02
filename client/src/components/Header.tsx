import { Link } from "wouter";
import { ShoppingCart, Search, User, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface HeaderProps {
  cartItemCount?: number;
  onSearchClick?: () => void;
}

export default function Header({ cartItemCount = 0, onSearchClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-black border-b-2 border-red-600">
      <div className="bg-black text-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex h-16 items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              <Link href="/" data-testid="link-home">
                <div className="flex items-center gap-2">
                  <div className="bg-red-600 px-3 py-1">
                    <span className="text-2xl font-bold text-white italic">ALL_PARTS</span>
                  </div>
                </div>
              </Link>

              <nav className="hidden lg:flex items-center gap-1">
                <Link href="/" data-testid="link-brands">
                  <Button variant="ghost" className="text-white hover:bg-red-900/20 hover:text-white">
                    Бренды
                  </Button>
                </Link>
                <Link href="/parts" data-testid="link-all-parts">
                  <Button variant="ghost" className="text-white hover:bg-red-900/20 hover:text-white">
                    Каталог
                  </Button>
                </Link>
                <Button variant="ghost" className="text-white hover:bg-red-900/20 hover:text-white">
                  ATV/UTV
                </Button>
                <Button variant="ghost" className="text-white hover:bg-red-900/20 hover:text-white">
                  Мото
                </Button>
                <Button variant="ghost" className="text-white hover:bg-red-900/20 hover:text-white">
                  Водная техника
                </Button>
              </nav>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={onSearchClick}
                className="text-white hover:bg-red-900/20 hover:text-white"
                data-testid="button-search"
              >
                <Search className="h-5 w-5" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-red-900/20 hover:text-white"
              >
                <User className="h-5 w-5" />
              </Button>

              <Link href="/cart" data-testid="link-cart">
                <Button variant="ghost" size="icon" className="relative text-white hover:bg-red-900/20 hover:text-white">
                  <ShoppingCart className="h-5 w-5" />
                  {cartItemCount > 0 && (
                    <Badge
                      className="absolute -right-1 -top-1 h-5 min-w-5 px-1 flex items-center justify-center text-xs bg-red-600 text-white border-0"
                      data-testid="badge-cart-count"
                    >
                      {cartItemCount}
                    </Badge>
                  )}
                </Button>
              </Link>

              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-red-900/20 hover:text-white lg:hidden"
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