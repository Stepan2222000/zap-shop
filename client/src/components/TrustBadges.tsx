import { Truck, RotateCcw, BadgeCheck } from "lucide-react";

export default function TrustBadges() {
  const badges = [
    {
      icon: Truck,
      title: "Быстрая доставка",
      description: "По России и СНГ",
    },
    {
      icon: RotateCcw,
      title: "Возврат 14 дней",
      description: "Без лишних вопросов",
    },
    {
      icon: BadgeCheck,
      title: "Гарантия качества",
      description: "Только оригинал",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {badges.map((badge, index) => (
        <div
          key={index}
          className="flex flex-col items-center text-center gap-2 p-4"
          data-testid={`badge-trust-${index}`}
        >
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            <badge.icon className="h-6 w-6 text-primary" />
          </div>
          <h3 className="font-semibold text-sm">{badge.title}</h3>
          <p className="text-xs text-muted-foreground">{badge.description}</p>
        </div>
      ))}
    </div>
  );
}
