import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/useAuth";
import {
  useHasQuizAccess,
  useQuiz,
  useStartQuizAttempt,
} from "@/hooks/useQueries";
import {
  Link,
  createFileRoute,
  useNavigate,
  useParams,
} from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  CheckCircle,
  Clock,
  Loader2,
  Lock,
  Play,
  Trophy,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/quiz/$quizId")({
  component: QuizDetailPage,
});

function formatRupiah(price: bigint): string {
  return `Rp ${Number(price).toLocaleString("id-ID")}`;
}

function QuizDetailPage() {
  const { quizId } = useParams({ from: "/quiz/$quizId" });
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [isStarting, setIsStarting] = useState(false);

  const quizIdBigInt = BigInt(quizId);

  const {
    data: quiz,
    isLoading: quizLoading,
    error: quizError,
  } = useQuiz(quizIdBigInt);
  const { data: hasAccess, isLoading: accessLoading } = useHasQuizAccess(
    user?.id ?? null,
    quizIdBigInt,
  );

  const startAttempt = useStartQuizAttempt();

  const isFree = quiz?.price === BigInt(0);
  const canAccess = isFree || hasAccess || !isAuthenticated;

  const handleStartQuiz = async () => {
    if (!isAuthenticated || !user) {
      toast.error("Silakan masuk terlebih dahulu untuk memulai kuis.");
      navigate({ to: "/login" });
      return;
    }

    if (!canAccess) {
      toast.error("Anda belum memiliki akses ke paket soal ini.");
      return;
    }

    setIsStarting(true);
    try {
      const attempt = await startAttempt.mutateAsync({
        userId: user.id,
        quizId: quizIdBigInt,
      });
      toast.success("Kuis dimulai! Selamat mengerjakan.");
      navigate({ to: `/attempt/${attempt.id}` });
    } catch (err) {
      toast.error("Gagal memulai kuis. Silakan coba lagi.");
      console.error(err);
    } finally {
      setIsStarting(false);
    }
  };

  if (quizLoading) {
    return (
      <div className="container px-4 py-8 md:px-6 md:py-12">
        <div className="space-y-8">
          <Skeleton className="h-8 w-32" />
          <div className="space-y-4">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton
                key={`quiz-detail-skeleton-${i}-${Date.now()}`}
                className="h-24 rounded-xl"
              />
            ))}
          </div>
          <Skeleton className="h-32 rounded-xl" />
        </div>
      </div>
    );
  }

  if (quizError || !quiz) {
    return (
      <div className="container px-4 py-8 md:px-6 md:py-12">
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <AlertCircle className="h-12 w-12 text-destructive mb-4" />
            <h3 className="font-display text-xl font-semibold text-foreground">
              Paket Soal Tidak Ditemukan
            </h3>
            <p className="mt-2 text-muted-foreground max-w-sm">
              Paket soal yang Anda cari tidak tersedia atau telah dihapus.
            </p>
            <Link to="/quizzes" className="mt-6">
              <Button variant="outline" className="gap-2">
                <ArrowLeft className="h-4 w-4" /> Kembali ke Daftar Paket
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container px-4 py-8 md:px-6 md:py-12">
      <div className="space-y-8">
        {/* Back Link */}
        <Link
          to="/quizzes"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-smooth hover:text-primary"
          data-ocid="quiz_detail.back_link"
        >
          <ArrowLeft className="h-4 w-4" /> Kembali ke Daftar Paket
        </Link>

        {/* Quiz Header */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="gap-1">
              <BookOpen className="h-3.5 w-3.5" /> Paket Soal
            </Badge>
            {isFree && (
              <Badge className="bg-success/10 text-success border-success/30 gap-1">
                <CheckCircle className="h-3 w-3" /> Gratis
              </Badge>
            )}
            {hasAccess && (
              <Badge className="bg-primary/10 text-primary border-primary/30 gap-1">
                <CheckCircle className="h-3 w-3" /> Akses Tersedia
              </Badge>
            )}
            {!isFree && !hasAccess && isAuthenticated && (
              <Badge className="bg-warning/10 text-warning border-warning/30 gap-1">
                <Lock className="h-3 w-3" /> Berbayar
              </Badge>
            )}
          </div>

          <h1 className="font-display text-3xl font-bold text-foreground md:text-4xl">
            {quiz.title}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            {quiz.description}
          </p>
        </div>

        {/* Quiz Info Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-xl font-bold text-foreground">
                  {Number(quiz.totalQuestions)}
                </p>
                <p className="text-sm text-muted-foreground">Jumlah Soal</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-xl font-bold text-foreground">
                  {Number(quiz.durationMinutes)}
                </p>
                <p className="text-sm text-muted-foreground">Menit</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning/10 text-warning">
                <Trophy className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-xl font-bold text-foreground">
                  {isFree ? "Gratis" : formatRupiah(quiz.price)}
                </p>
                <p className="text-sm text-muted-foreground">Harga</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10 text-success">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-xl font-bold text-foreground">
                  {Number(quiz.totalQuestions)}
                </p>
                <p className="text-sm text-muted-foreground">Soal Tersedia</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Area */}
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6">
            <div>
              <h3 className="font-display text-lg font-semibold text-foreground">
                Siap untuk Memulai?
              </h3>
              <p className="text-sm text-muted-foreground">
                {accessLoading
                  ? "Memeriksa akses..."
                  : canAccess
                    ? "Kamu sudah memiliki akses ke paket soal ini."
                    : "Beli paket soal ini untuk mendapatkan akses penuh."}
              </p>
            </div>
            <Button
              size="lg"
              className="gap-2 shrink-0"
              onClick={handleStartQuiz}
              disabled={
                isStarting || accessLoading || (!canAccess && isAuthenticated)
              }
              data-ocid="quiz_detail.start_button"
            >
              {isStarting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Memulai...
                </>
              ) : canAccess || !isAuthenticated ? (
                <>
                  <Play className="h-4 w-4" /> Mulai Kuis
                </>
              ) : (
                <>
                  <Lock className="h-4 w-4" /> Beli Paket
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Questions Preview */}
        <div className="space-y-4">
          <h2 className="font-display text-xl font-semibold text-foreground">
            Daftar Soal
          </h2>
          <div className="space-y-2">
            {[
              "q-preview-a",
              "q-preview-b",
              "q-preview-c",
              "q-preview-d",
              "q-preview-e",
            ]
              .slice(0, Math.min(5, Number(quiz.totalQuestions)))
              .map((key, i) => (
                <Card key={key} data-ocid={`quiz_detail.question.${i + 1}`}>
                  <CardContent className="flex items-center gap-4 p-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 font-display text-sm font-bold text-primary">
                      {i + 1}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Soal #{i + 1}
                    </p>
                  </CardContent>
                </Card>
              ))}
            {Number(quiz.totalQuestions) > 5 && (
              <p className="text-center text-sm text-muted-foreground py-2">
                Dan {Number(quiz.totalQuestions) - 5} soal lainnya...
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
