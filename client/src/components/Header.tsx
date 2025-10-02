import { Link } from "wouter";
import { ShoppingCart, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface HeaderProps {
  cartItemCount?: number;
  onSearchClick?: () => void;
}

export default function Header({ cartItemCount = 0, onSearchClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b bg-card">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/" data-testid="link-home">
            <h1 className="text-xl font-bold text-foreground hover-elevate px-3 py-2 rounded-md">
              Запчасти.ру
            </h1>
          </Link>

          <nav className="hidden md:flex items-center gap-2">
            <Link href="/" data-testid="link-brands">
              <Button variant="ghost" size="default">
                Бренды
              </Button>
            </Link>
            <Link href="/parts" data-testid="link-all-parts">
              <Button variant="ghost" size="default">
                Все запчасти
              </Button>
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={onSearchClick}
              data-testid="button-search"
            >
              <Search className="h-5 w-5" />
            </Button>

            <Link href="/cart" data-testid="link-cart">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {cartItemCount > 0 && (
                  <Badge
                    className="absolute -right-1 -top-1 h-5 min-w-5 px-1 flex items-center justify-center text-xs"
                    variant="destructive"
                    data-testid="badge-cart-count"
                  >
                    {cartItemCount}
                  </Badge>
                )}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
