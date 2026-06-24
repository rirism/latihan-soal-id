import type { Category } from "@/backend";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

interface CategoryCardProps {
  category: Category;
  index?: number;
}

const iconMap: Record<string, string> = {
  matematika: "📐",
  fisika: "⚛️",
  kimia: "🧪",
  biologi: "🧬",
  sejarah: "📜",
  geografi: "🌍",
  ekonomi: "💰",
  bahasa: "📚",
  default: "📖",
};

function getCategoryIcon(icon?: string, name = ""): string {
  if (icon && iconMap[icon.toLowerCase()]) {
    return iconMap[icon.toLowerCase()];
  }
  const lowerName = name.toLowerCase();
  for (const [key, value] of Object.entries(iconMap)) {
    if (lowerName.includes(key)) return value;
  }
  return iconMap.default;
}

export function CategoryCard({ category, index = 0 }: CategoryCardProps) {
  return (
    <Link
      to="/quizzes"
      search={{ category: category.id.toString() }}
      className="block"
      data-ocid={`category.card.item.${index + 1}`}
    >
      <Card className="group h-full overflow-hidden transition-smooth hover:shadow-elevated hover:border-primary/30 cursor-pointer">
        <CardContent className="flex flex-col items-center justify-center gap-3 p-6 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-3xl transition-smooth group-hover:bg-primary/20">
            {getCategoryIcon(category.icon, category.name)}
          </div>
          <div className="space-y-1">
            <h3 className="font-display text-base font-semibold text-foreground transition-smooth group-hover:text-primary">
              {category.name}
            </h3>
            <p className="text-xs text-muted-foreground line-clamp-2">
              {category.description}
            </p>
          </div>
          <div className="flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-smooth group-hover:opacity-100">
            Lihat Paket <ArrowRight className="h-3 w-3" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
