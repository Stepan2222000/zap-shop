import { Card } from "@/components/ui/card";
import { Link } from "wouter";

interface BrandCardProps {
  name: string;
  logo?: string;
  slug: string;
  bgImage?: string;
}

const brandBackgrounds: Record<string, string> = {
  yamaha: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), radial-gradient(circle, #1e40af 0%, #1e3a8a 100%)",
  honda: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), radial-gradient(circle, #dc2626 0%, #991b1b 100%)",
  "sea-doo": "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), radial-gradient(circle, #fbbf24 0%, #f59e0b 100%)",
  polaris: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), radial-gradient(circle, #374151 0%, #111827 100%)",
  kawasaki: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), radial-gradient(circle, #16a34a 0%, #15803d 100%)",
  suzuki: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), radial-gradient(circle, #facc15 0%, #eab308 100%)",
  "can-am": "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), radial-gradient(circle, #f97316 0%, #ea580c 100%)",
  "arctic-cat": "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), radial-gradient(circle, #10b981 0%, #059669 100%)",
};

export default function BrandCard({ name, logo, slug, bgImage }: BrandCardProps) {
  const background = brandBackgrounds[slug] || "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
  
  return (
    <Link href={`/parts?brand=${slug}`} data-testid={`link-brand-${slug}`}>
      <Card 
        className="relative overflow-hidden h-40 cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl border-0"
        style={{
          background: bgImage ? `url(${bgImage})` : background,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="relative h-full flex flex-col items-center justify-center p-4">
          {logo ? (
            <img
              src={logo}
              alt={name}
              className="h-16 w-auto object-contain filter brightness-0 invert"
              data-testid={`img-brand-${slug}`}
            />
          ) : (
            <h3 className="text-2xl font-bold text-white uppercase tracking-wider text-center">
              {name}
            </h3>
          )}
        </div>
      </Card>
    </Link>
  );
}