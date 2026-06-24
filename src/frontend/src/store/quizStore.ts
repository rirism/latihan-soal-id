import type { QuizAttempt, UserAnswer } from "@/backend";
import { create } from "zustand";

interface QuizState {
  currentAttempt: QuizAttempt | null;
  currentAnswers: Map<bigint, bigint>; // questionId -> selectedOptionId
  timeRemaining: number; // in seconds
  setCurrentAttempt: (attempt: QuizAttempt | null) => void;
  setAnswer: (questionId: bigint, optionId: bigint) => void;
  removeAnswer: (questionId: bigint) => void;
  setTimeRemaining: (seconds: number) => void;
  clearQuiz: () => void;
}

export const useQuizStore = create<QuizState>((set) => ({
  currentAttempt: null,
  currentAnswers: new Map(),
  timeRemaining: 0,
  setCurrentAttempt: (attempt) => set({ currentAttempt: attempt }),
  setAnswer: (questionId, optionId) =>
    set((state) => {
      const newAnswers = new Map(state.currentAnswers);
      newAnswers.set(questionId, optionId);
      return { currentAnswers: newAnswers };
    }),
  removeAnswer: (questionId) =>
    set((state) => {
      const newAnswers = new Map(state.currentAnswers);
      newAnswers.delete(questionId);
      return { currentAnswers: newAnswers };
    }),
  setTimeRemaining: (seconds) => set({ timeRemaining: seconds }),
  clearQuiz: () =>
    set({
      currentAttempt: null,
      currentAnswers: new Map(),
      timeRemaining: 0,
    }),
}));
