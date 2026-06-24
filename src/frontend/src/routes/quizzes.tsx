import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useCategories, useQuizzes } from "@/hooks/useQueries";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Clock, Filter, Search, X } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/quizzes")({
  component: QuizListPage,
});

function formatRupiah(price: bigint): string {
  return `Rp ${Number(price).toLocaleString("id-ID")}`;
}

function QuizListPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const { data: categories, isLoading: categoriesLoading } = useCategories();
  const { data: quizzes, isLoading: quizzesLoading } = useQuizzes();

  const filteredQuizzes =
    quizzes?.filter((quiz) => {
      const matchesSearch =
        !searchQuery ||
        quiz.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        !selectedCategory || quiz.categoryId.toString() === selectedCategory;
      return matchesSearch && matchesCategory;
    }) ?? [];

  return (
    <div className="container px-4 py-8 md:px-6 md:py-12">
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl font-bold text-foreground md:text-4xl">
                Paket Soal
              </h1>
              <p className="mt-2 text-muted-foreground">
                Temukan paket soal yang sesuai dengan kebutuhanmu
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <BookOpen className="h-4 w-4" />
              <span>{quizzes?.length ?? 0} paket tersedia</span>
            </div>
          </div>

          {/* Search & Filter */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Cari paket soal..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-ocid="quizzes.search_input"
              />
            </div>
            {selectedCategory && (
              <Button
                variant="outline"
                onClick={() => setSelectedCategory(null)}
                className="gap-2"
                data-ocid="quizzes.clear_filter_button"
              >
                <X className="h-4 w-4" /> Hapus Filter
              </Button>
            )}
          </div>
        </div>

        {/* Categories */}
        {!selectedCategory && (
          <div className="space-y-4">
            <h2 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
              <Filter className="h-4 w-4" /> Kategori
            </h2>
            {categoriesLoading ? (
              <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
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
                  <Skeleton key={key} className="h-20 rounded-xl" />
                ))}
              </div>
            ) : categories && categories.length > 0 ? (
              <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {categories.map((cat, i) => (
                  <button
                    type="button"
                    key={cat.id.toString()}
                    onClick={() => setSelectedCategory(cat.id.toString())}
                    className="w-full text-left rounded-xl border bg-card p-4 transition-smooth hover:shadow-elevated hover:border-primary/30"
                    data-ocid={`quizzes.category_filter.${i + 1}`}
                  >
                    <h3 className="font-display text-base font-semibold text-foreground">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                      {cat.description}
                    </p>
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Belum ada kategori tersedia.
              </p>
            )}
          </div>
        )}

        {/* Quizzes Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-foreground">
              {selectedCategory ? "Paket Soal" : "Semua Paket Soal"}
            </h2>
            {selectedCategory && (
              <Badge variant="outline" className="gap-1">
                <BookOpen className="h-3.5 w-3.5" />
                {filteredQuizzes.length} paket
              </Badge>
            )}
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
          ) : filteredQuizzes.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredQuizzes.map((quiz, i) => (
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
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                <Search className="h-10 w-10 text-muted-foreground mb-4" />
                <h3 className="font-display text-lg font-semibold text-foreground">
                  Tidak Ditemukan
                </h3>
                <p className="mt-2 text-sm text-muted-foreground max-w-sm">
                  Coba ubah kata kunci pencarian atau pilih kategori lain.
                </p>
                {searchQuery && (
                  <Button
                    variant="outline"
                    className="mt-4 gap-2"
                    onClick={() => setSearchQuery("")}
                    data-ocid="quizzes.clear_search_button"
                  >
                    <X className="h-4 w-4" /> Hapus Pencarian
                  </Button>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
