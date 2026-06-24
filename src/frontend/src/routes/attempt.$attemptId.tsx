import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { createFileRoute, useParams } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";

export const Route = createFileRoute("/attempt/$attemptId")({
  component: QuizAttemptPage,
});

function QuizAttemptPage() {
  const { attemptId: _attemptId } = useParams({ from: "/attempt/$attemptId" });
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(3600); // 60 minutes
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [answers, setAnswers] = useState<Map<number, number>>(new Map());

  const totalQuestions = 20;

  // Timer countdown
  useEffect(() => {
    if (timeRemaining <= 0) return;

    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timeRemaining]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleSelectAnswer = (optionIndex: number) => {
    setAnswers((prev) => {
      const newAnswers = new Map(prev);
      newAnswers.set(currentQuestionIndex, optionIndex);
      return newAnswers;
    });
  };

  const handleSubmit = useCallback(async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    // Simulate submission
    setTimeout(() => {
      window.location.href = "/dashboard";
    }, 1500);
  }, [isSubmitting]);

  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;
  const answeredCount = answers.size;

  // Mock question data
  const question = {
    text: `Berikut ini adalah soal nomor ${currentQuestionIndex + 1}. Pilih jawaban yang paling tepat berdasarkan pengetahuan dan pemahaman Anda.`,
    options: [
      "Jawaban A - Pilihan pertama untuk soal ini",
      "Jawaban B - Pilihan kedua untuk soal ini",
      "Jawaban C - Pilihan ketiga untuk soal ini",
      "Jawaban D - Pilihan keempat untuk soal ini",
      "Jawaban E - Pilihan kelima untuk soal ini",
    ],
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)] bg-muted/30">
      {/* Top Bar */}
      <div className="sticky top-16 z-40 border-b bg-card/95 backdrop-blur-sm">
        <div className="container px-4 py-3 md:px-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <a href="/quizzes" data-ocid="attempt.back_link">
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <span>←</span>
                </Button>
              </a>
              <div>
                <p className="font-display text-sm font-semibold text-foreground">
                  Soal {currentQuestionIndex + 1} dari {totalQuestions}
                </p>
                <Progress value={progress} className="w-32 h-1.5 mt-1" />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Badge
                variant="outline"
                className={`gap-1 ${
                  timeRemaining < 300
                    ? "border-destructive/30 text-destructive"
                    : "border-warning/30 text-warning"
                }`}
              >
                <span>⏱️</span>
                {formatTime(timeRemaining)}
              </Badge>
              <Button
                size="sm"
                variant="destructive"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="gap-1"
                data-ocid="attempt.submit_button"
              >
                <span>📤</span> Kumpulkan
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 container px-4 py-6 md:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
          {/* Question Area */}
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6 space-y-6">
                {/* Question Text */}
                <div className="space-y-3">
                  <Badge variant="outline" className="w-fit">
                    Soal {currentQuestionIndex + 1}
                  </Badge>
                  <h2 className="font-display text-lg font-semibold text-foreground leading-relaxed">
                    {question.text}
                  </h2>
                </div>

                {/* Options */}
                <div className="space-y-3">
                  {question.options.map((option, i) => {
                    const isSelected = answers.get(currentQuestionIndex) === i;

                    return (
                      <button
                        type="button"
                        key={`option-${String.fromCharCode(65 + i)}`}
                        onClick={() => handleSelectAnswer(i)}
                        className={`w-full flex items-start gap-3 rounded-lg border p-4 text-left transition-smooth hover:bg-muted/50 ${
                          isSelected
                            ? "border-primary bg-primary/5"
                            : "border-border bg-card"
                        }`}
                        data-ocid={`attempt.option.${i + 1}`}
                      >
                        <div
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold ${
                            isSelected
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-muted-foreground/30 text-muted-foreground"
                          }`}
                        >
                          {String.fromCharCode(65 + i)}
                        </div>
                        <span className="text-sm text-foreground pt-0.5">
                          {option}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <Button
                variant="outline"
                onClick={() =>
                  setCurrentQuestionIndex((prev) => Math.max(0, prev - 1))
                }
                disabled={currentQuestionIndex === 0}
                className="gap-2"
                data-ocid="attempt.prev_button"
              >
                <span>←</span> Sebelumnya
              </Button>
              <Button
                onClick={() =>
                  setCurrentQuestionIndex((prev) =>
                    Math.min(totalQuestions - 1, prev + 1),
                  )
                }
                disabled={currentQuestionIndex === totalQuestions - 1}
                className="gap-2"
                data-ocid="attempt.next_button"
              >
                Selanjutnya <span>→</span>
              </Button>
            </div>
          </div>

          {/* Sidebar - Question Navigator */}
          <div className="space-y-4">
            <Card>
              <CardContent className="p-4">
                <h3 className="font-display text-sm font-semibold text-foreground mb-3">
                  Navigasi Soal
                </h3>
                <div className="grid grid-cols-5 gap-2">
                  {[
                    "nav-a",
                    "nav-b",
                    "nav-c",
                    "nav-d",
                    "nav-e",
                    "nav-f",
                    "nav-g",
                    "nav-h",
                    "nav-i",
                    "nav-j",
                    "nav-k",
                    "nav-l",
                    "nav-m",
                    "nav-n",
                    "nav-o",
                    "nav-p",
                    "nav-q",
                    "nav-r",
                    "nav-s",
                    "nav-t",
                  ]
                    .slice(0, totalQuestions)
                    .map((key, i) => {
                      const isAnswered = answers.has(i);
                      const isCurrent = i === currentQuestionIndex;

                      return (
                        <button
                          type="button"
                          key={key}
                          onClick={() => setCurrentQuestionIndex(i)}
                          className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium transition-smooth ${
                            isCurrent
                              ? "bg-primary text-primary-foreground"
                              : isAnswered
                                ? "bg-success/10 text-success border border-success/30"
                                : "bg-muted text-muted-foreground hover:bg-muted/80"
                          }`}
                          data-ocid={`attempt.nav.${i + 1}`}
                        >
                          {isAnswered ? <span>✓</span> : i + 1}
                        </button>
                      );
                    })}
                </div>

                <div className="mt-4 space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded bg-success/10 border border-success/30" />
                    <span className="text-muted-foreground">Terjawab</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded bg-primary" />
                    <span className="text-muted-foreground">
                      Sedang dikerjakan
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded bg-muted" />
                    <span className="text-muted-foreground">Belum dijawab</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Summary */}
            <Card>
              <CardContent className="p-4 space-y-3">
                <h3 className="font-display text-sm font-semibold text-foreground">
                  Ringkasan
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Terjawab</span>
                    <span className="font-medium text-foreground">
                      {answeredCount}/{totalQuestions}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Belum dijawab</span>
                    <span className="font-medium text-foreground">
                      {totalQuestions - answeredCount}
                    </span>
                  </div>
                </div>
                <Button
                  className="w-full gap-2"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  data-ocid="attempt.sidebar_submit_button"
                >
                  <span>📤</span> Kumpulkan Jawaban
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
