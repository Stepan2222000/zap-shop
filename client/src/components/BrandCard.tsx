import { Card } from "@/components/ui/card";
import { Link } from "wouter";

interface BrandCardProps {
  name: string;
  logo?: string;
  slug: string;
}

export default function BrandCard({ name, logo, slug }: BrandCardProps) {
  return (
    <Link href={`/parts?brand=${slug}`} data-testid={`link-brand-${slug}`}>
      <Card className="p-6 hover-elevate active-elevate-2 cursor-pointer h-full flex flex-col items-center justify-center gap-3 min-h-32">
        {logo ? (
          <img
            src={logo}
            alt={name}
            className="h-12 w-auto object-contain"
            data-testid={`img-brand-${slug}`}
          />
        ) : (
          <div className="h-12 w-12 rounded-md bg-muted flex items-center justify-center">
            <span className="text-lg font-bold text-muted-foreground">
              {name.charAt(0)}
            </span>
          </div>
        )}
        <span className="text-sm font-semibold text-center text-foreground">
          {name}
        </span>
      </Card>
    </Link>
  );
}
