import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { ChevronRight } from "lucide-react";
import { useState } from "react";
import arcticCatImg from "@assets/stock_images/arctic_cat_snowmobil_ea49253f.jpg";
import canAmImg from "@assets/stock_images/can-am_atv_off-road__dc04d753.jpg";
import hondaImg from "@assets/stock_images/honda_motorcycle_spo_224c7519.jpg";
import kawasakiImg from "@assets/stock_images/kawasaki_motorcycle__caddd5c1.jpg";
import polarisImg from "@assets/stock_images/polaris_rzr_off-road_3bfae365.jpg";
import seaDooImg from "@assets/stock_images/sea-doo_jet_ski_wate_f9297c78.jpg";
import suzukiImg from "@assets/stock_images/suzuki_motorcycle_sp_a78346c9.jpg";
import yamahaImg from "@assets/stock_images/yamaha_motorcycle_ra_f836e3ec.jpg";

interface BrandCardProps {
  name: string;
  logo?: string;
  slug: string;
  bgImage?: string;
  productCount?: number;
}

const brandImages: Record<string, string> = {
  yamaha: yamahaImg,
  honda: hondaImg,
  "sea-doo": seaDooImg,
  polaris: polarisImg,
  kawasaki: kawasakiImg,
  suzuki: suzukiImg,
  "can-am": canAmImg,
  "arctic-cat": arcticCatImg,
};

const brandBackgrounds: Record<string, string> = {
  yamaha: "linear-gradient(135deg, #0066CC 0%, #003D7A 100%)",
  honda: "linear-gradient(135deg, #FF0000 0%, #CC0000 100%)",
  "sea-doo": "linear-gradient(135deg, #FFD700 0%, #FFB300 100%)",
  polaris: "linear-gradient(135deg, #003366 0%, #001A33 100%)",
  kawasaki: "linear-gradient(135deg, #00A651 0%, #007A3D 100%)",
  suzuki: "linear-gradient(135deg, #FFCC00 0%, #FF9900 100%)",
  "can-am": "linear-gradient(135deg, #FF6600 0%, #CC5200 100%)",
  "arctic-cat": "linear-gradient(135deg, #00D084 0%, #00A067 100%)",
};

export default function BrandCard({ name, logo, slug, bgImage, productCount = 156 }: BrandCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const brandImage = brandImages[slug];
  const background = brandBackgrounds[slug] || "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
  
  return (
    <Link href={`/parts?brand=${slug}`} data-testid={`link-brand-${slug}`}>
      <Card 
        className="relative overflow-hidden h-32 cursor-pointer transition-all duration-500 hover:scale-105 hover:shadow-2xl border-0 group"
        style={
          brandImage 
            ? { backgroundImage: `url(${brandImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }
            : bgImage 
            ? { backgroundImage: `url(${bgImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }
            : { background }
        }
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/20" />
        <div className={`absolute inset-0 bg-white/10 transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />
        
        <div className="relative h-full flex flex-col justify-between p-4">
          <div className="flex-1 flex items-center justify-center">
            {logo ? (
              <img
                src={logo}
                alt={name}
                className="h-12 w-auto object-contain filter brightness-0 invert transition-transform duration-500 group-hover:scale-110"
                data-testid={`img-brand-${slug}`}
              />
            ) : (
              <h3 className="text-xl font-bold text-white uppercase tracking-wider text-center transition-transform duration-500 group-hover:scale-110">
                {name}
              </h3>
            )}
          </div>
          
          <div className="flex items-center justify-between text-white/90">
            <span className="text-xs font-medium">{productCount} товаров</span>
            <ChevronRight className={`h-4 w-4 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`} />
          </div>
        </div>
        
        {/* Animated border */}
        <div className={`absolute inset-0 border-2 border-white/30 transition-all duration-500 ${isHovered ? 'opacity-100 scale-105' : 'opacity-0 scale-100'}`} />
      </Card>
    </Link>
  );
}