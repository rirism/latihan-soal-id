import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/dashboard")({
  component: DashboardPage,
});

function DashboardPage() {
  // Mock data
  const attempts = [
    {
      id: "1",
      quizTitle: "Paket Soal UTBK Saintek",
      status: "completed",
      score: 85,
      startedAt: "2024-01-15",
      totalCorrect: 170,
      totalWrong: 30,
    },
    {
      id: "2",
      quizTitle: "Paket Soal CPNS 2024",
      status: "inProgress",
      startedAt: "2024-01-14",
    },
  ];

  const accessibleQuizzes = [
    {
      id: "1",
      title: "Paket Soal UTBK Saintek",
      desc: "Persiapan UTBK saintek",
      questions: 200,
      duration: 180,
    },
    {
      id: "2",
      title: "Paket Soal Matematika Dasar",
      desc: "Fundamental matematika",
      questions: 100,
      duration: 90,
    },
  ];

  const transactions = [
    {
      id: "1",
      type: "quiz",
      itemId: "1",
      amount: 0,
      status: "paid",
      createdAt: "2024-01-15",
    },
    {
      id: "2",
      type: "subscription",
      itemId: "2",
      amount: 99000,
      status: "paid",
      createdAt: "2024-01-10",
    },
  ];

  const completedAttempts = attempts.filter((a) => a.status === "completed");
  const totalAttempts = attempts.length;
  const completedCount = completedAttempts.length;
  const averageScore =
    completedAttempts.length > 0
      ? completedAttempts.reduce((sum, a) => sum + (a.score || 0), 0) /
        completedAttempts.length
      : 0;

  return (
    <div className="container px-4 py-8 md:px-6 md:py-12">
      <div>
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-foreground md:text-4xl">
            Halo, Pengguna!
          </h1>
          <p className="mt-2 text-muted-foreground">
            Pantau progres belajarmu dan lanjutkan latihan.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary text-2xl">
                📝
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-foreground">
                  {totalAttempts}
                </p>
                <p className="text-sm text-muted-foreground">Total Percobaan</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/10 text-success text-2xl">
                ✓
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-foreground">
                  {completedCount}
                </p>
                <p className="text-sm text-muted-foreground">Selesai</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent text-2xl">
                🏆
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-foreground">
                  {Math.round(averageScore)}
                </p>
                <p className="text-sm text-muted-foreground">Rata-rata Skor</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-warning/10 text-warning text-2xl">
                📚
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-foreground">
                  {accessibleQuizzes.length}
                </p>
                <p className="text-sm text-muted-foreground">Paket Aktif</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="active" className="space-y-6">
          <TabsList className="w-full justify-start" data-ocid="dashboard.tabs">
            <TabsTrigger value="active" data-ocid="dashboard.tab.active">
              Paket Aktif
            </TabsTrigger>
            <TabsTrigger value="history" data-ocid="dashboard.tab.history">
              Riwayat
            </TabsTrigger>
            <TabsTrigger
              value="transactions"
              data-ocid="dashboard.tab.transactions"
            >
              Transaksi
            </TabsTrigger>
          </TabsList>

          {/* Active Quizzes Tab */}
          <TabsContent value="active">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-semibold text-foreground">
                  Paket Soalmu
                </h2>
                <a
                  href="/quizzes"
                  className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                  data-ocid="dashboard.see_all_quizzes_link"
                >
                  Lihat Semua →
                </a>
              </div>

              {accessibleQuizzes.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {accessibleQuizzes.map((quiz, _i) => (
                    <div
                      key={quiz.id}
                      className="group rounded-xl border bg-card p-6 transition-smooth hover:shadow-elevated"
                    >
                      <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-primary transition-smooth">
                        {quiz.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {quiz.desc}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                        <span>📝 {quiz.questions} soal</span>
                        <span>⏱️ {quiz.duration} menit</span>
                      </div>
                      <a
                        href={`/quiz/${quiz.id}`}
                        className="mt-4 inline-flex items-center gap-1 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-smooth"
                      >
                        Mulai →
                      </a>
                    </div>
                  ))}
                </div>
              ) : (
                <Card>
                  <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                    <span className="text-4xl mb-4">📚</span>
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      Belum Ada Paket Aktif
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground max-w-sm">
                      Mulai belajar dengan membeli paket soal atau berlangganan.
                    </p>
                    <a
                      href="/quizzes"
                      className="mt-4"
                      data-ocid="dashboard.browse_quizzes_button"
                    >
                      <Button className="gap-2">
                        <span>→</span> Jelajahi Paket Soal
                      </Button>
                    </a>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history">
            <div className="space-y-4">
              <h2 className="font-display text-xl font-semibold text-foreground">
                Riwayat Percobaan
              </h2>

              {attempts.length > 0 ? (
                <div className="space-y-3">
                  {attempts.map((attempt, i) => (
                    <Card
                      key={attempt.id}
                      className="overflow-hidden"
                      data-ocid={`dashboard.history.item.${i + 1}`}
                    >
                      <CardContent className="flex items-center justify-between p-4">
                        <div className="flex items-center gap-4">
                          <div
                            className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                              attempt.status === "completed"
                                ? "bg-success/10 text-success"
                                : "bg-warning/10 text-warning"
                            }`}
                          >
                            {attempt.status === "completed" ? (
                              <span>✓</span>
                            ) : (
                              <span>⏱️</span>
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-foreground">
                              {attempt.quizTitle}
                            </p>
                            <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                              <span>📅 {attempt.startedAt}</span>
                              {attempt.status === "completed" && (
                                <span>🏆 Skor: {attempt.score}</span>
                              )}
                            </div>
                          </div>
                        </div>
                        <Badge
                          variant={
                            attempt.status === "completed"
                              ? "default"
                              : "secondary"
                          }
                          className={
                            attempt.status === "completed"
                              ? "bg-success/10 text-success border-success/30"
                              : ""
                          }
                        >
                          {attempt.status === "completed"
                            ? "Selesai"
                            : "Berlangsung"}
                        </Badge>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card>
                  <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                    <span className="text-4xl mb-4">📈</span>
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      Belum Ada Riwayat
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground max-w-sm">
                      Mulai kerjakan soal untuk melihat riwayat percobaanmu.
                    </p>
                    <a
                      href="/quizzes"
                      className="mt-4"
                      data-ocid="dashboard.start_quiz_button"
                    >
                      <Button className="gap-2">
                        <span>→</span> Mulai Latihan
                      </Button>
                    </a>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          {/* Transactions Tab */}
          <TabsContent value="transactions">
            <div className="space-y-4">
              <h2 className="font-display text-xl font-semibold text-foreground">
                Riwayat Transaksi
              </h2>

              {transactions.length > 0 ? (
                <div className="space-y-3">
                  {transactions.map((transaction, i) => (
                    <Card
                      key={transaction.id}
                      data-ocid={`dashboard.transaction.item.${i + 1}`}
                    >
                      <CardContent className="flex items-center justify-between p-4">
                        <div className="flex items-center gap-4">
                          <div
                            className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                              transaction.status === "paid"
                                ? "bg-success/10 text-success"
                                : transaction.status === "pending"
                                  ? "bg-warning/10 text-warning"
                                  : "bg-destructive/10 text-destructive"
                            }`}
                          >
                            {transaction.status === "paid" ? (
                              <span>✓</span>
                            ) : transaction.status === "pending" ? (
                              <span>⏱️</span>
                            ) : (
                              <span>⚠️</span>
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-foreground">
                              {transaction.type === "subscription"
                                ? "Langganan"
                                : "Paket Soal"}{" "}
                              #{transaction.itemId}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                              📅 {transaction.createdAt}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-display font-semibold text-foreground">
                            Rp {transaction.amount.toLocaleString("id-ID")}
                          </p>
                          <Badge
                            variant="outline"
                            className={`mt-1 ${
                              transaction.status === "paid"
                                ? "border-success/30 text-success"
                                : transaction.status === "pending"
                                  ? "border-warning/30 text-warning"
                                  : "border-destructive/30 text-destructive"
                            }`}
                          >
                            {transaction.status === "paid"
                              ? "Lunas"
                              : transaction.status === "pending"
                                ? "Menunggu"
                                : "Gagal"}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card>
                  <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                    <span className="text-4xl mb-4">📅</span>
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      Belum Ada Transaksi
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground max-w-sm">
                      Riwayat pembelian dan langganan akan muncul di sini.
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
