import type { Quiz } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle,
  Clock,
  FileQuestion,
  Lock,
} from "lucide-react";

interface QuizCardProps {
  quiz: Quiz;
  hasAccess?: boolean;
  isCompleted?: boolean;
  index?: number;
}

export function QuizCard({
  quiz,
  hasAccess = false,
  isCompleted = false,
  index = 0,
}: QuizCardProps) {
  const price = Number(quiz.price);
  const isFree = price === 0;

  return (
    <Card
      className={cn(
        "group overflow-hidden transition-smooth hover:shadow-elevated",
        isCompleted && "border-success/30 bg-success/5",
      )}
      data-ocid={`quiz.card.item.${index + 1}`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-display text-lg font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-smooth">
              {quiz.title}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
              {quiz.description}
            </p>
          </div>
          {isCompleted && (
            <Badge
              variant="outline"
              className="shrink-0 border-success/30 text-success"
            >
              <CheckCircle className="mr-1 h-3 w-3" />
              Selesai
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Meta Info */}
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <FileQuestion className="h-4 w-4" />
            <span>{quiz.totalQuestions.toString()} soal</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{quiz.durationMinutes.toString()} menit</span>
          </div>
        </div>

        {/* Price & Action */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {isFree ? (
              <Badge variant="secondary" className="bg-success/10 text-success">
                Gratis
              </Badge>
            ) : (
              <span className="font-display text-lg font-bold text-primary">
                Rp {price.toLocaleString("id-ID")}
              </span>
            )}
          </div>

          <Link
            to={hasAccess || isFree ? "/quiz/$quizId" : "/quiz/$quizId"}
            params={{ quizId: quiz.id.toString() }}
            data-ocid={`quiz.card.action_button.${index + 1}`}
          >
            <Button
              size="sm"
              variant={hasAccess || isFree ? "default" : "outline"}
              className="gap-1"
            >
              {hasAccess || isFree ? (
                <>
                  Mulai <ArrowRight className="h-4 w-4" />
                </>
              ) : (
                <>
                  <Lock className="h-3.5 w-3.5" /> Beli
                </>
              )}
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
