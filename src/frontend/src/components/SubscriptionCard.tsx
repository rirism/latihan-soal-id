import type { SubscriptionPlan } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Check, Crown, Star, Zap } from "lucide-react";

interface SubscriptionCardProps {
  plan: SubscriptionPlan;
  isPopular?: boolean;
  index?: number;
  onSubscribe?: (planId: bigint) => void;
}

export function SubscriptionCard({
  plan,
  isPopular = false,
  index = 0,
  onSubscribe,
}: SubscriptionCardProps) {
  const price = Number(plan.price);
  const durationDays = Number(plan.durationDays);

  // Mock features based on plan name/price
  const features = [
    `Akses ${durationDays} hari penuh`,
    "Semua paket soal tersedia",
    "Pembahasan lengkap",
    "Riwayat & analisis hasil",
    ...(price > 50000 ? ["Prioritas dukungan", "Download materi"] : []),
    ...(price > 100000 ? ["Sesi mentoring", "Sertifikat digital"] : []),
  ];

  return (
    <Card
      className={cn(
        "relative overflow-hidden transition-smooth hover:shadow-elevated",
        isPopular && "border-primary/30 shadow-elevated",
      )}
      data-ocid={`subscription.card.item.${index + 1}`}
    >
      {isPopular && (
        <div className="absolute right-0 top-0">
          <Badge className="rounded-bl-lg rounded-tr-none bg-primary text-primary-foreground">
            <Star className="mr-1 h-3 w-3" />
            Populer
          </Badge>
        </div>
      )}

      <CardHeader className={cn("pb-3", isPopular && "pt-8")}>
        <div className="flex items-center gap-2">
          <div
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-xl",
              isPopular
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground",
            )}
          >
            {price > 100000 ? (
              <Crown className="h-5 w-5" />
            ) : (
              <Zap className="h-5 w-5" />
            )}
          </div>
          <div>
            <h3 className="font-display text-lg font-semibold text-foreground">
              {plan.name}
            </h3>
            <p className="text-xs text-muted-foreground">{plan.description}</p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Price */}
        <div className="flex items-baseline gap-1">
          <span className="font-display text-3xl font-bold text-primary">
            Rp {price.toLocaleString("id-ID")}
          </span>
          <span className="text-sm text-muted-foreground">
            / {durationDays} hari
          </span>
        </div>

        {/* Features */}
        <ul className="space-y-2.5">
          {features.map((feature, i) => (
            <li
              key={`feature-${i}-${Date.now()}`}
              className="flex items-start gap-2 text-sm text-muted-foreground"
            >
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Button
          className="w-full"
          variant={isPopular ? "default" : "outline"}
          onClick={() => onSubscribe?.(plan.id)}
          data-ocid={`subscription.card.subscribe_button.${index + 1}`}
        >
          Berlangganan Sekarang
        </Button>
      </CardContent>
    </Card>
  );
}
