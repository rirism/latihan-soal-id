import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/useAuth";
import {
  useCategories,
  useQuizzes,
  useSubscriptionPlans,
} from "@/hooks/useQueries";
import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  CheckCircle,
  Clock,
  Crown,
  Shield,
  Star,
  Trophy,
  Users,
  Zap,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: LandingPage,
});

function formatRupiah(price: bigint): string {
  return `Rp ${Number(price).toLocaleString("id-ID")}`;
}

function LandingPage() {
  const { isAuthenticated } = useAuth();
  const { data: categories, isLoading: categoriesLoading } = useCategories();
  const { data: quizzes, isLoading: quizzesLoading } = useQuizzes();
  const { data: subscriptionPlans, isLoading: plansLoading } =
    useSubscriptionPlans();

  const featuredQuizzes = quizzes?.slice(0, 6) ?? [];
  const activePlans =
    subscriptionPlans?.filter((p) => p.isActive).slice(0, 3) ?? [];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background">
        <div className="container px-4 py-16 md:px-6 md:py-24 lg:py-32">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm text-primary">
                <Star className="h-3.5 w-3.5" />
                Platform Latihan Soal #1 Indonesia
              </div>
              <h1 className="font-display text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
                Persiapkan Masa Depanmu dengan{" "}
                <span className="text-primary">Latihan Terbaik</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg">
                Ribuan soal berkualitas dengan pembahasan lengkap. Mulai dari
                UTBK, CPNS, hingga tes akademik.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/quizzes" data-ocid="landing.hero.cta_primary">
                  <Button size="lg" className="gap-2">
                    Mulai Belajar <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                {!isAuthenticated && (
                  <Link to="/login" data-ocid="landing.hero.cta_secondary">
                    <Button size="lg" variant="outline" className="gap-2">
                      Daftar Gratis
                    </Button>
                  </Link>
                )}
              </div>

              {/* Stats */}
              <div className="flex flex-wrap gap-6 pt-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <BookOpen className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-display text-lg font-bold text-foreground">
                      5000+
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Soal Tersedia
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                    <Users className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-display text-lg font-bold text-foreground">
                      10rb+
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Pengguna Aktif
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                    <Trophy className="h-5 w-5 text-success" />
                  </div>
                  <div>
                    <p className="font-display text-lg font-bold text-foreground">
                      95%
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Tingkat Kelulusan
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="relative aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 blur-3xl" />
                <div className="relative rounded-2xl border bg-card p-6 shadow-elevated">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                        <BookOpen className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="font-display font-semibold">
                          Paket Soal UTBK
                        </p>
                        <p className="text-sm text-muted-foreground">
                          200 soal • 180 menit
                        </p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="h-2 w-full rounded-full bg-muted">
                        <div className="h-2 w-3/4 rounded-full bg-primary" />
                      </div>
                      <p className="text-xs text-muted-foreground">
                        75% selesai
                      </p>
                    </div>
                    <div className="flex items-center gap-2 rounded-lg bg-muted/50 p-3">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">
                        Sisa waktu: 45 menit
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="bg-muted/30 py-16 md:py-20">
        <div className="container px-4 md:px-6">
          <div className="mb-10 text-center">
            <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">
              Kategori Soal
            </h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              Pilih kategori yang sesuai dengan kebutuhan persiapanmu
            </p>
          </div>

          {categoriesLoading ? (
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {[
                "cat-skeleton-a",
                "cat-skeleton-b",
                "cat-skeleton-c",
                "cat-skeleton-d",
                "cat-skeleton-e",
                "cat-skeleton-f",
                "cat-skeleton-g",
                "cat-skeleton-h",
              ].map((key) => (
                <Skeleton key={key} className="h-32 rounded-xl" />
              ))}
            </div>
          ) : categories && categories.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {categories.map((cat, i) => (
                <Link
                  key={cat.id.toString()}
                  to="/quizzes"
                  search={{ category: cat.id.toString() }}
                  className="group block rounded-xl border bg-card p-6 text-center transition-smooth hover:shadow-elevated hover:border-primary/30"
                  data-ocid={`category.card.item.${i + 1}`}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-smooth group-hover:bg-primary/20 mx-auto mb-3">
                    <BookOpen className="h-7 w-7" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-foreground transition-smooth group-hover:text-primary">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                    {cat.description}
                  </p>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground">
                Belum ada kategori tersedia.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Featured Quizzes Section */}
      <section className="bg-background py-16 md:py-20">
        <div className="container px-4 md:px-6">
          <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">
                Paket Soal Populer
              </h2>
              <p className="mt-3 text-muted-foreground">
                Paket soal paling banyak dikerjakan oleh pengguna
              </p>
            </div>
            <Link
              to="/quizzes"
              className="flex items-center gap-1 text-sm font-medium text-primary transition-smooth hover:underline"
              data-ocid="landing.quizzes.see_all_link"
            >
              Lihat Semua <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {quizzesLoading ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                "quiz-skeleton-a",
                "quiz-skeleton-b",
                "quiz-skeleton-c",
                "quiz-skeleton-d",
                "quiz-skeleton-e",
                "quiz-skeleton-f",
              ].map((key) => (
                <Skeleton key={key} className="h-48 rounded-xl" />
              ))}
            </div>
          ) : featuredQuizzes.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {featuredQuizzes.map((quiz, i) => (
                <div
                  key={quiz.id.toString()}
                  className="group rounded-xl border bg-card p-6 transition-smooth hover:shadow-elevated"
                  data-ocid={`quiz.card.item.${i + 1}`}
                >
                  <h3 className="font-display text-lg font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-smooth">
                    {quiz.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                    {quiz.description}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <BookOpen className="h-3.5 w-3.5" />{" "}
                      {Number(quiz.totalQuestions)} soal
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />{" "}
                      {Number(quiz.durationMinutes)} menit
                    </span>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-display text-lg font-bold text-primary">
                      {quiz.price === BigInt(0)
                        ? "Gratis"
                        : formatRupiah(quiz.price)}
                    </span>
                    <Link
                      to="/quiz/$quizId"
                      params={{ quizId: quiz.id.toString() }}
                      data-ocid={`quiz.card.action_button.${i + 1}`}
                    >
                      <Button size="sm" className="gap-1">
                        Mulai <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground">
                Belum ada paket soal tersedia.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Subscription Plans Section */}
      <section className="bg-muted/30 py-16 md:py-20">
        <div className="container px-4 md:px-6">
          <div className="mb-10 text-center">
            <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">
              Paket Langganan
            </h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              Akses seluruh paket soal dengan harga terbaik
            </p>
          </div>

          {plansLoading ? (
            <div className="grid gap-4 md:grid-cols-3">
              {["plan-skeleton-a", "plan-skeleton-b", "plan-skeleton-c"].map(
                (key) => (
                  <Skeleton key={key} className="h-80 rounded-xl" />
                ),
              )}
            </div>
          ) : activePlans.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-3">
              {activePlans.map((plan, i) => (
                <div
                  key={plan.id.toString()}
                  className={`relative rounded-xl border bg-card p-6 transition-smooth hover:shadow-elevated ${i === 1 ? "border-primary/30 shadow-elevated" : ""}`}
                  data-ocid={`subscription.card.item.${i + 1}`}
                >
                  {i === 1 && (
                    <div className="absolute right-0 top-0">
                      <span className="inline-flex items-center gap-1 rounded-bl-lg bg-primary px-2 py-1 text-xs text-primary-foreground">
                        <Star className="h-3 w-3" /> Populer
                      </span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 mb-4">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${i === 1 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
                    >
                      {i === 2 ? (
                        <Crown className="h-5 w-5" />
                      ) : (
                        <Zap className="h-5 w-5" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-foreground">
                        {plan.name}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {plan.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-baseline gap-1 mb-4">
                    <span className="font-display text-3xl font-bold text-primary">
                      {formatRupiah(plan.price)}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      / {Number(plan.durationDays)} hari
                    </span>
                  </div>
                  <ul className="space-y-2.5 mb-6">
                    <li className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="mt-0.5 h-4 w-4 text-success shrink-0" />
                      <span>Akses {Number(plan.durationDays)} hari penuh</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="mt-0.5 h-4 w-4 text-success shrink-0" />
                      <span>Semua paket soal tersedia</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="mt-0.5 h-4 w-4 text-success shrink-0" />
                      <span>Pembahasan lengkap</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="mt-0.5 h-4 w-4 text-success shrink-0" />
                      <span>Riwayat & analisis hasil</span>
                    </li>
                  </ul>
                  <Button
                    className="w-full"
                    variant={i === 1 ? "default" : "outline"}
                    data-ocid={`subscription.card.subscribe_button.${i + 1}`}
                  >
                    Berlangganan Sekarang
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground">
                Belum ada paket langganan tersedia.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-background py-16 md:py-20">
        <div className="container px-4 md:px-6">
          <div className="mb-10 text-center">
            <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">
              Kenapa Memilih Kami?
            </h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              Fitur unggulan untuk pengalaman belajar terbaik
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: BookOpen,
                title: "Ribuan Soal Berkualitas",
                desc: "Soal-soal yang telah dikurasi oleh tim ahli bidangnya masing-masing.",
                color: "bg-primary/10 text-primary",
              },
              {
                icon: Clock,
                title: "Simulasi Ujian Realistis",
                desc: "Timer dan format soal yang menyerupai kondisi ujian sebenarnya.",
                color: "bg-accent/10 text-accent",
              },
              {
                icon: Shield,
                title: "Pembahasan Lengkap",
                desc: "Setiap soal dilengkapi dengan pembahasan yang detail dan mudah dipahami.",
                color: "bg-success/10 text-success",
              },
              {
                icon: Trophy,
                title: "Tracking Progres",
                desc: "Pantau perkembangan belajarmu dengan analisis hasil yang detail.",
                color: "bg-warning/10 text-warning",
              },
              {
                icon: CheckCircle,
                title: "Akses Selamanya",
                desc: "Setelah membeli, akses soal dan pembahasan tidak akan pernah hilang.",
                color: "bg-primary/10 text-primary",
              },
              {
                icon: Users,
                title: "Komunitas Belajar",
                desc: "Bergabung dengan ribuan pelajar lainnya untuk saling berbagi ilmu.",
                color: "bg-accent/10 text-accent",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border bg-card p-6 transition-smooth hover:shadow-elevated"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${feature.color}`}
                >
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
