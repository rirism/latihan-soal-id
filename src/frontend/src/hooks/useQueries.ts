import { createActor } from "@/backend";
import type {
  AccessType,
  Category,
  Difficulty,
  PaymentMethod,
  PaymentStatus,
  Question,
  Quiz,
  QuizAttempt,
  QuizQuestion,
  Role,
  SubscriptionPlan,
  Transaction,
  TransactionType,
  User,
  UserAnswer,
  UserId,
  UserQuizAccess,
  UserSubscription,
} from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// Local type to avoid conflict with generic Option<T> from @/backend
interface QuizOption {
  id: bigint;
  questionId: bigint;
  optionText: string;
  isCorrect: boolean;
  createdAt: bigint;
  updatedAt: bigint;
}

// Categories
export function useCategories() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listCategories();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCategory(id: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Category | null>({
    queryKey: ["category", id?.toString()],
    queryFn: async () => {
      if (!actor || !id) return null;
      return actor.getCategory(id);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useCreateCategory() {
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async ({
      name,
      slug,
      description,
      icon,
    }: {
      name: string;
      slug: string;
      description: string;
      icon: string | null;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createCategory(name, slug, description, icon);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
  });
}

export function useUpdateCategory() {
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async ({
      id,
      name,
      slug,
      description,
      icon,
    }: {
      id: bigint;
      name: string;
      slug: string;
      description: string;
      icon: string | null;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateCategory(id, name, slug, description, icon);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
  });
}

export function useDeleteCategory() {
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteCategory(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
  });
}

// Quizzes
export function useQuizzes() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Quiz[]>({
    queryKey: ["quizzes"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listQuizzes();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useQuiz(id: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Quiz | null>({
    queryKey: ["quiz", id?.toString()],
    queryFn: async () => {
      if (!actor || !id) return null;
      return actor.getQuiz(id);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useQuizzesByCategory(categoryId: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Quiz[]>({
    queryKey: ["quizzes", "category", categoryId?.toString()],
    queryFn: async () => {
      if (!actor || !categoryId) return [];
      return actor.listQuizzesByCategory(categoryId);
    },
    enabled: !!actor && !isFetching && !!categoryId,
  });
}

export function useCreateQuiz() {
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async ({
      categoryId,
      title,
      slug,
      description,
      durationMinutes,
      totalQuestions,
      price,
    }: {
      categoryId: bigint;
      title: string;
      slug: string;
      description: string;
      durationMinutes: bigint;
      totalQuestions: bigint;
      price: bigint;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createQuiz(
        categoryId,
        title,
        slug,
        description,
        durationMinutes,
        totalQuestions,
        price,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["quizzes"] });
    },
  });
}

export function useUpdateQuiz() {
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async ({
      id,
      categoryId,
      title,
      slug,
      description,
      durationMinutes,
      totalQuestions,
      price,
      isActive,
    }: {
      id: bigint;
      categoryId: bigint;
      title: string;
      slug: string;
      description: string;
      durationMinutes: bigint;
      totalQuestions: bigint;
      price: bigint;
      isActive: boolean;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateQuiz(
        id,
        categoryId,
        title,
        slug,
        description,
        durationMinutes,
        totalQuestions,
        price,
        isActive,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["quizzes"] });
    },
  });
}

export function useDeleteQuiz() {
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteQuiz(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["quizzes"] });
    },
  });
}

// Questions
export function useQuestions() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Question[]>({
    queryKey: ["questions"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listQuestions();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useQuestion(id: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Question | null>({
    queryKey: ["question", id?.toString()],
    queryFn: async () => {
      if (!actor || !id) return null;
      return actor.getQuestion(id);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useCreateQuestion() {
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async ({
      questionText,
      explanation,
      difficulty,
    }: {
      questionText: string;
      explanation: string;
      difficulty: Difficulty;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createQuestion(questionText, explanation, difficulty);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["questions"] });
    },
  });
}

export function useUpdateQuestion() {
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async ({
      id,
      questionText,
      explanation,
      difficulty,
    }: {
      id: bigint;
      questionText: string;
      explanation: string;
      difficulty: Difficulty;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateQuestion(id, questionText, explanation, difficulty);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["questions"] });
    },
  });
}

export function useDeleteQuestion() {
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteQuestion(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["questions"] });
    },
  });
}

export function useOptionsByQuestion(questionId: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<QuizOption[]>({
    queryKey: ["options", "question", questionId?.toString()],
    queryFn: async () => {
      if (!actor || !questionId) return [];
      return actor.listOptionsByQuestion(questionId);
    },
    enabled: !!actor && !isFetching && !!questionId,
  });
}

export function useQuestionsByQuiz(quizId: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<QuizQuestion[]>({
    queryKey: ["quizQuestions", quizId?.toString()],
    queryFn: async () => {
      if (!actor || !quizId) return [];
      return actor.listQuestionsByQuiz(quizId);
    },
    enabled: !!actor && !isFetching && !!quizId,
  });
}

// Subscription Plans
export function useSubscriptionPlans() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<SubscriptionPlan[]>({
    queryKey: ["subscriptionPlans"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listSubscriptionPlans();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateSubscriptionPlan() {
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async ({
      name,
      slug,
      description,
      price,
      durationDays,
    }: {
      name: string;
      slug: string;
      description: string;
      price: bigint;
      durationDays: bigint;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createSubscriptionPlan(
        name,
        slug,
        description,
        price,
        durationDays,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["subscriptionPlans"] });
    },
  });
}

export function useUpdateSubscriptionPlan() {
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async ({
      id,
      name,
      slug,
      description,
      price,
      durationDays,
      isActive,
    }: {
      id: bigint;
      name: string;
      slug: string;
      description: string;
      price: bigint;
      durationDays: bigint;
      isActive: boolean;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateSubscriptionPlan(
        id,
        name,
        slug,
        description,
        price,
        durationDays,
        isActive,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["subscriptionPlans"] });
    },
  });
}

export function useDeleteSubscriptionPlan() {
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteSubscriptionPlan(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["subscriptionPlans"] });
    },
  });
}

// Quiz Attempts
export function useQuizAttempt(id: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<QuizAttempt | null>({
    queryKey: ["quizAttempt", id?.toString()],
    queryFn: async () => {
      if (!actor || !id) return null;
      return actor.getQuizAttempt(id);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useQuizAttemptsByUser(userId: UserId | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<QuizAttempt[]>({
    queryKey: ["quizAttempts", "user", userId?.toString()],
    queryFn: async () => {
      if (!actor || !userId) return [];
      return actor.listQuizAttemptsByUser(userId);
    },
    enabled: !!actor && !isFetching && !!userId,
  });
}

export function useQuizAttemptsByQuiz(quizId: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<QuizAttempt[]>({
    queryKey: ["quizAttempts", "quiz", quizId?.toString()],
    queryFn: async () => {
      if (!actor || !quizId) return [];
      return actor.listQuizAttemptsByQuiz(quizId);
    },
    enabled: !!actor && !isFetching && !!quizId,
  });
}

// User Answers
export function useUserAnswersByAttempt(attemptId: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<UserAnswer[]>({
    queryKey: ["userAnswers", "attempt", attemptId?.toString()],
    queryFn: async () => {
      if (!actor || !attemptId) return [];
      return actor.listUserAnswersByAttempt(attemptId);
    },
    enabled: !!actor && !isFetching && !!attemptId,
  });
}

// User Quiz Access
export function useUserQuizAccess(userId: UserId | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<UserQuizAccess[]>({
    queryKey: ["userQuizAccess", userId?.toString()],
    queryFn: async () => {
      if (!actor || !userId) return [];
      return actor.listUserQuizAccess(userId);
    },
    enabled: !!actor && !isFetching && !!userId,
  });
}

export function useHasQuizAccess(userId: UserId | null, quizId: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<boolean>({
    queryKey: ["hasQuizAccess", userId?.toString(), quizId?.toString()],
    queryFn: async () => {
      if (!actor || !userId || !quizId) return false;
      return actor.hasQuizAccess(userId, quizId);
    },
    enabled: !!actor && !isFetching && !!userId && !!quizId,
  });
}

export function useGrantQuizAccess() {
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async ({
      userId,
      quizId,
      accessType,
      expiresAt,
    }: {
      userId: UserId;
      quizId: bigint;
      accessType: AccessType;
      expiresAt: bigint | null;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.grantQuizAccess(userId, quizId, accessType, expiresAt);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["userQuizAccess"] });
      queryClient.invalidateQueries({ queryKey: ["hasQuizAccess"] });
    },
  });
}

export function useMarkQuizAsCompleted() {
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.markQuizAsCompleted(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["userQuizAccess"] });
    },
  });
}

// User Subscriptions
export function useUserSubscriptions(userId: UserId | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<UserSubscription[]>({
    queryKey: ["userSubscriptions", userId?.toString()],
    queryFn: async () => {
      if (!actor || !userId) return [];
      return actor.listUserSubscriptions(userId);
    },
    enabled: !!actor && !isFetching && !!userId,
  });
}

export function useHasActiveSubscription(userId: UserId | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<boolean>({
    queryKey: ["hasActiveSubscription", userId?.toString()],
    queryFn: async () => {
      if (!actor || !userId) return false;
      return actor.hasActiveSubscription(userId);
    },
    enabled: !!actor && !isFetching && !!userId,
  });
}

export function useCreateUserSubscription() {
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async ({
      userId,
      subscriptionPlanId,
      startedAt,
      expiresAt,
    }: {
      userId: UserId;
      subscriptionPlanId: bigint;
      startedAt: bigint;
      expiresAt: bigint;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createUserSubscription(
        userId,
        subscriptionPlanId,
        startedAt,
        expiresAt,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["userSubscriptions"] });
      queryClient.invalidateQueries({ queryKey: ["hasActiveSubscription"] });
    },
  });
}

export function useDeactivateSubscription() {
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deactivateSubscription(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["userSubscriptions"] });
      queryClient.invalidateQueries({ queryKey: ["hasActiveSubscription"] });
    },
  });
}

// Transactions
export function useTransactionsByUser(userId: UserId | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Transaction[]>({
    queryKey: ["transactions", "user", userId?.toString()],
    queryFn: async () => {
      if (!actor || !userId) return [];
      return actor.listTransactionsByUser(userId);
    },
    enabled: !!actor && !isFetching && !!userId,
  });
}

export function useAllTransactions() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Transaction[]>({
    queryKey: ["transactions", "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAllTransactions();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateTransaction() {
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async ({
      userId,
      transactionType,
      itemId,
      amount,
      paymentMethod,
    }: {
      userId: UserId;
      transactionType: TransactionType;
      itemId: bigint;
      amount: bigint;
      paymentMethod: PaymentMethod;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createTransaction(
        userId,
        transactionType,
        itemId,
        amount,
        paymentMethod,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
    },
  });
}

export function useUpdateTransactionStatus() {
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async ({
      id,
      status,
      midtransOrderId,
      midtransTransactionId,
    }: {
      id: bigint;
      status: PaymentStatus;
      midtransOrderId: string | null;
      midtransTransactionId: string | null;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateTransactionStatus(
        id,
        status,
        midtransOrderId,
        midtransTransactionId,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
    },
  });
}

export function useMarkTransactionAsPaid() {
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async ({
      id,
      midtransTransactionId,
    }: { id: bigint; midtransTransactionId: string }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.markTransactionAsPaid(id, midtransTransactionId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
    },
  });
}

// Users
export function useUsers() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<User[]>({
    queryKey: ["users"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listUsers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUser(id: UserId | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<User | null>({
    queryKey: ["user", id?.toString()],
    queryFn: async () => {
      if (!actor || !id) return null;
      return actor.getUser(id);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useUpdateUser() {
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async ({
      id,
      name,
      email,
      role,
      googleId,
      avatarUrl,
    }: {
      id: UserId;
      name: string;
      email: string;
      role: Role;
      googleId: string | null;
      avatarUrl: string | null;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateUser(id, name, email, role, googleId, avatarUrl);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
}

export function useDeleteUser() {
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async (id: UserId) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteUser(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
}

// Admin Stats
export function useTotalUsers() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<bigint>({
    queryKey: ["totalUsers"],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getTotalUsers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useTotalRevenue() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<bigint>({
    queryKey: ["totalRevenue"],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getTotalRevenue();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRecentTransactions(limit: bigint = BigInt(10)) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Transaction[]>({
    queryKey: ["recentTransactions", limit.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getRecentTransactions(limit);
    },
    enabled: !!actor && !isFetching,
  });
}

// Mutations
export function useStartQuizAttempt() {
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async ({
      userId,
      quizId,
    }: { userId: UserId; quizId: bigint }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.startQuizAttempt(userId, quizId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["quizAttempts"] });
    },
  });
}

export function useSubmitQuizAttempt() {
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async ({
      id,
      score,
      totalCorrect,
      totalWrong,
    }: {
      id: bigint;
      score: bigint;
      totalCorrect: bigint;
      totalWrong: bigint;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.submitQuizAttempt(id, score, totalCorrect, totalWrong);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["quizAttempts"] });
    },
  });
}

export function useCreateUserAnswer() {
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async ({
      quizAttemptId,
      questionId,
      selectedOptionId,
      isCorrect,
    }: {
      quizAttemptId: bigint;
      questionId: bigint;
      selectedOptionId: bigint;
      isCorrect: boolean;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createUserAnswer(
        quizAttemptId,
        questionId,
        selectedOptionId,
        isCorrect,
      );
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: [
          "userAnswers",
          "attempt",
          variables.quizAttemptId.toString(),
        ],
      });
    },
  });
}
