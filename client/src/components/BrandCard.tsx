import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { ChevronRight } from "lucide-react";

interface BrandCardProps {
  name: string;
  logo?: string;
  slug: string;
  bgImage?: string;
  productCount?: number;
}

export default function BrandCard({ name, logo, slug, productCount = 156 }: BrandCardProps) {
  return (
    <Link href={`/parts?brand=${slug}`} data-testid={`link-brand-${slug}`}>
      <Card className="relative overflow-hidden h-40 cursor-pointer transition-all duration-200 hover:shadow-lg border group">
        <div className="h-full flex flex-col justify-between p-6">
          <div className="flex-1 flex items-center justify-center">
            {logo ? (
              <img
                src={logo}
                alt={name}
                className="h-16 w-auto object-contain opacity-80 group-hover:opacity-100 transition-opacity"
                data-testid={`img-brand-${slug}`}
              />
            ) : (
              <h3 className="text-2xl font-semibold text-foreground text-center">
                {name}
              </h3>
            )}
          </div>

          <div className="flex items-center justify-between text-sm text-muted-foreground group-hover:text-foreground transition-colors">
            <span>{productCount} товаров</span>
            <ChevronRight className="h-4 w-4" />
          </div>
        </div>
      </Card>
    </Link>
  );
}
