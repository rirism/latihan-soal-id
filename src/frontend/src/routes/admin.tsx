import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/admin")({
  component: AdminDashboardPage,
});

function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState("overview");

  // Mock data
  const quizzes = [
    {
      id: "1",
      title: "Paket Soal UTBK Saintek",
      category: "Saintek",
      totalQuestions: 200,
      durationMinutes: 180,
      price: 0,
    },
    {
      id: "2",
      title: "Paket Soal CPNS 2024",
      category: "Umum",
      totalQuestions: 300,
      durationMinutes: 120,
      price: 99000,
    },
    {
      id: "3",
      title: "Paket Soal Soshum",
      category: "Soshum",
      totalQuestions: 180,
      durationMinutes: 150,
      price: 79000,
    },
  ];

  const questions = [
    {
      id: "1",
      text: "Berapakah hasil dari 2 + 2?",
      difficulty: "easy",
      points: 5,
    },
    {
      id: "2",
      text: "Jelaskan teori relativitas...",
      difficulty: "hard",
      points: 20,
    },
    { id: "3", text: "Apa rumus kimia air?", difficulty: "easy", points: 5 },
  ];

  const transactions = [
    {
      id: "1",
      userId: "user1",
      itemId: "2",
      amount: 99000,
      status: "paid",
      createdAt: "2024-01-15",
    },
    {
      id: "2",
      userId: "user2",
      itemId: "3",
      amount: 79000,
      status: "pending",
      createdAt: "2024-01-14",
    },
  ];

  const totalRevenue = transactions.reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="container px-4 py-8 md:px-6 md:py-12">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <a
              href="/"
              className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-smooth hover:text-primary"
              data-ocid="admin.back_link"
            >
              <span>←</span> Kembali ke Beranda
            </a>
            <h1 className="font-display text-3xl font-bold text-foreground">
              Dashboard Admin
            </h1>
            <p className="text-muted-foreground">
              Kelola paket soal, soal, pengguna, dan transaksi
            </p>
          </div>
          <div className="flex gap-2">
            <Button className="gap-2" data-ocid="admin.add_quiz_button">
              <span>+</span> Tambah Paket
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary text-xl">
                📚
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-foreground">
                  {quizzes.length}
                </p>
                <p className="text-sm text-muted-foreground">
                  Total Paket Soal
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent text-xl">
                📝
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-foreground">
                  {questions.length}
                </p>
                <p className="text-sm text-muted-foreground">Total Soal</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning/10 text-warning text-xl">
                👥
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-foreground">
                  2
                </p>
                <p className="text-sm text-muted-foreground">Total Pengguna</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10 text-success text-xl">
                📈
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-foreground">
                  Rp {totalRevenue.toLocaleString("id-ID")}
                </p>
                <p className="text-sm text-muted-foreground">
                  Total Pendapatan
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4 lg:w-auto">
            <TabsTrigger value="overview">Ringkasan</TabsTrigger>
            <TabsTrigger value="quizzes">Paket Soal</TabsTrigger>
            <TabsTrigger value="questions">Soal</TabsTrigger>
            <TabsTrigger value="transactions">Transaksi</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-4">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-display text-lg font-semibold text-foreground mb-4">
                  Aktivitas Terbaru
                </h3>
                <div className="space-y-4">
                  {transactions.slice(0, 5).map((t, i) => (
                    <div
                      key={t.id}
                      className="flex items-center justify-between rounded-lg border p-4"
                      data-ocid={`admin.transaction.${i + 1}`}
                    >
                      <div className="space-y-1">
                        <p className="font-medium text-sm text-foreground">
                          Transaksi #{t.id}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          User: {t.userId}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-display font-bold text-foreground">
                          Rp {t.amount.toLocaleString("id-ID")}
                        </p>
                        <Badge
                          variant={
                            t.status === "paid"
                              ? "default"
                              : t.status === "pending"
                                ? "outline"
                                : "destructive"
                          }
                          className="text-xs"
                        >
                          {t.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                  {transactions.length === 0 && (
                    <p className="text-center text-muted-foreground py-8">
                      Belum ada transaksi
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Quizzes Tab */}
          <TabsContent value="quizzes">
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-row items-center justify-between mb-4">
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    Daftar Paket Soal
                  </h3>
                  <Button
                    size="sm"
                    className="gap-2"
                    data-ocid="admin.add_quiz_table_button"
                  >
                    <span>+</span> Tambah
                  </Button>
                </div>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Judul</TableHead>
                      <TableHead>Kategori</TableHead>
                      <TableHead>Soal</TableHead>
                      <TableHead>Durasi</TableHead>
                      <TableHead>Harga</TableHead>
                      <TableHead className="text-right">Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {quizzes.map((quiz, i) => (
                      <TableRow key={quiz.id} data-ocid={`admin.quiz.${i + 1}`}>
                        <TableCell className="font-medium">
                          {quiz.title}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{quiz.category}</Badge>
                        </TableCell>
                        <TableCell>{quiz.totalQuestions}</TableCell>
                        <TableCell>{quiz.durationMinutes} menit</TableCell>
                        <TableCell>
                          {quiz.price === 0
                            ? "Gratis"
                            : `Rp ${quiz.price.toLocaleString("id-ID")}`}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              data-ocid={`admin.edit_quiz.${i + 1}`}
                            >
                              <span>✏️</span>
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-destructive hover:text-destructive"
                              data-ocid={`admin.delete_quiz.${i + 1}`}
                            >
                              <span>🗑️</span>
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                    {quizzes.length === 0 && (
                      <TableRow>
                        <TableCell
                          colSpan={6}
                          className="text-center text-muted-foreground py-8"
                        >
                          Belum ada paket soal
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Questions Tab */}
          <TabsContent value="questions">
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-row items-center justify-between mb-4">
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    Daftar Soal
                  </h3>
                  <Button
                    size="sm"
                    className="gap-2"
                    data-ocid="admin.add_question_button"
                  >
                    <span>+</span> Tambah
                  </Button>
                </div>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Soal</TableHead>
                      <TableHead>Tingkat</TableHead>
                      <TableHead>Poin</TableHead>
                      <TableHead className="text-right">Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {questions.map((q, i) => (
                      <TableRow
                        key={q.id}
                        data-ocid={`admin.question.${i + 1}`}
                      >
                        <TableCell className="font-mono text-xs">
                          #{q.id}
                        </TableCell>
                        <TableCell className="max-w-xs truncate">
                          {q.text}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{q.difficulty}</Badge>
                        </TableCell>
                        <TableCell>{q.points}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              data-ocid={`admin.edit_question.${i + 1}`}
                            >
                              <span>✏️</span>
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-destructive hover:text-destructive"
                              data-ocid={`admin.delete_question.${i + 1}`}
                            >
                              <span>🗑️</span>
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                    {questions.length === 0 && (
                      <TableRow>
                        <TableCell
                          colSpan={5}
                          className="text-center text-muted-foreground py-8"
                        >
                          Belum ada soal
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Transactions Tab */}
          <TabsContent value="transactions">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-display text-lg font-semibold text-foreground mb-4">
                  Daftar Transaksi
                </h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>User</TableHead>
                      <TableHead>Paket</TableHead>
                      <TableHead>Jumlah</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Tanggal</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {transactions.map((t, i) => (
                      <TableRow
                        key={t.id}
                        data-ocid={`admin.transaction_row.${i + 1}`}
                      >
                        <TableCell className="font-mono text-xs">
                          #{t.id}
                        </TableCell>
                        <TableCell>{t.userId}</TableCell>
                        <TableCell>{t.itemId}</TableCell>
                        <TableCell className="font-medium">
                          Rp {t.amount.toLocaleString("id-ID")}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              t.status === "paid"
                                ? "default"
                                : t.status === "pending"
                                  ? "outline"
                                  : "destructive"
                            }
                          >
                            {t.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-muted-foreground text-xs">
                          {t.createdAt}
                        </TableCell>
                      </TableRow>
                    ))}
                    {transactions.length === 0 && (
                      <TableRow>
                        <TableCell
                          colSpan={6}
                          className="text-center text-muted-foreground py-8"
                        >
                          Belum ada transaksi
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
