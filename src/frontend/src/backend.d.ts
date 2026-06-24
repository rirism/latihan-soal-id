import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export interface User {
    id: UserId;
    googleId?: string;
    name: string;
    createdAt: Timestamp;
    role: Role;
    email: string;
    updatedAt: Timestamp;
    avatarUrl?: string;
}
export interface QuizQuestion {
    id: bigint;
    questionId: bigint;
    quizId: bigint;
    questionOrder: bigint;
}
export interface Quiz {
    id: bigint;
    categoryId: bigint;
    title: string;
    createdAt: Timestamp;
    slug: string;
    description: string;
    isActive: boolean;
    updatedAt: Timestamp;
    totalQuestions: bigint;
    durationMinutes: bigint;
    price: bigint;
}
export interface Transaction {
    id: bigint;
    itemId: bigint;
    paymentStatus: PaymentStatus;
    paymentMethod: PaymentMethod;
    transactionType: TransactionType;
    midtransOrderId?: string;
    userId: UserId;
    createdAt: Timestamp;
    updatedAt: Timestamp;
    amount: bigint;
    paidAt?: Timestamp;
    midtransTransactionId?: string;
}
export type UserId = Principal;
export interface UserAnswer {
    id: bigint;
    quizAttemptId: bigint;
    createdAt: Timestamp;
    isCorrect: boolean;
    updatedAt: Timestamp;
    questionId: bigint;
    selectedOptionId: bigint;
}
export interface QuizAttempt {
    id: bigint;
    status: AttemptStatus;
    totalCorrect?: bigint;
    startedAt: Timestamp;
    userId: UserId;
    createdAt: Timestamp;
    submittedAt?: Timestamp;
    score?: bigint;
    updatedAt: Timestamp;
    quizId: bigint;
    totalWrong?: bigint;
}
export interface Option {
    id: bigint;
    createdAt: Timestamp;
    isCorrect: boolean;
    updatedAt: Timestamp;
    optionText: string;
    questionId: bigint;
}
export interface UserQuizAccess {
    id: bigint;
    completedAt?: Timestamp;
    expiresAt?: Timestamp;
    isCompleted: boolean;
    userId: UserId;
    createdAt: Timestamp;
    accessType: AccessType;
    purchasedAt: Timestamp;
    updatedAt: Timestamp;
    quizId: bigint;
}
export interface SubscriptionPlan {
    id: bigint;
    durationDays: bigint;
    name: string;
    createdAt: Timestamp;
    slug: string;
    description: string;
    isActive: boolean;
    updatedAt: Timestamp;
    price: bigint;
}
export interface UserSubscription {
    id: bigint;
    startedAt: Timestamp;
    expiresAt: Timestamp;
    userId: UserId;
    createdAt: Timestamp;
    isActive: boolean;
    updatedAt: Timestamp;
    subscriptionPlanId: bigint;
}
export interface Question {
    id: bigint;
    difficulty: Difficulty;
    explanation: string;
    createdAt: Timestamp;
    questionText: string;
    updatedAt: Timestamp;
}
export interface Category {
    id: bigint;
    icon?: string;
    name: string;
    createdAt: Timestamp;
    slug: string;
    description: string;
    updatedAt: Timestamp;
}
export enum AccessType {
    subscription = "subscription",
    single = "single"
}
export enum AttemptStatus {
    completed = "completed",
    inProgress = "inProgress"
}
export enum Difficulty {
    easy = "easy",
    hard = "hard",
    medium = "medium"
}
export enum PaymentMethod {
    qris = "qris",
    virtualAccount = "virtualAccount"
}
export enum PaymentStatus {
    cancelled = "cancelled",
    pending = "pending",
    paid = "paid",
    failed = "failed"
}
export enum Role {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum TransactionType {
    subscription = "subscription",
    quiz = "quiz"
}
export interface backendInterface {
    addQuestionToQuiz(quizId: bigint, questionId: bigint, questionOrder: bigint): Promise<QuizQuestion>;
    createCategory(name: string, slug: string, description: string, icon: string | null): Promise<Category>;
    createOption(questionId: bigint, optionText: string, isCorrect: boolean): Promise<Option>;
    createQuestion(questionText: string, explanation: string, difficulty: Difficulty): Promise<Question>;
    createQuiz(categoryId: bigint, title: string, slug: string, description: string, durationMinutes: bigint, totalQuestions: bigint, price: bigint): Promise<Quiz>;
    createSubscriptionPlan(name: string, slug: string, description: string, price: bigint, durationDays: bigint): Promise<SubscriptionPlan>;
    createTransaction(userId: UserId, transactionType: TransactionType, itemId: bigint, amount: bigint, paymentMethod: PaymentMethod): Promise<Transaction>;
    createUser(id: UserId, name: string, email: string, role: Role, googleId: string | null, avatarUrl: string | null): Promise<User>;
    createUserAnswer(quizAttemptId: bigint, questionId: bigint, selectedOptionId: bigint, isCorrect: boolean): Promise<UserAnswer>;
    createUserSubscription(userId: UserId, subscriptionPlanId: bigint, startedAt: Timestamp, expiresAt: Timestamp): Promise<UserSubscription>;
    deactivateSubscription(id: bigint): Promise<UserSubscription | null>;
    deleteCategory(id: bigint): Promise<boolean>;
    deleteOption(id: bigint): Promise<boolean>;
    deleteQuestion(id: bigint): Promise<boolean>;
    deleteQuiz(id: bigint): Promise<boolean>;
    deleteSubscriptionPlan(id: bigint): Promise<boolean>;
    deleteUser(id: UserId): Promise<boolean>;
    getCategory(id: bigint): Promise<Category | null>;
    getOption(id: bigint): Promise<Option | null>;
    getQuestion(id: bigint): Promise<Question | null>;
    getQuiz(id: bigint): Promise<Quiz | null>;
    getQuizAttempt(id: bigint): Promise<QuizAttempt | null>;
    getRecentTransactions(limit: bigint): Promise<Array<Transaction>>;
    getSubscriptionPlan(id: bigint): Promise<SubscriptionPlan | null>;
    getTotalRevenue(): Promise<bigint>;
    getTotalUsers(): Promise<bigint>;
    getTransaction(id: bigint): Promise<Transaction | null>;
    getUser(id: UserId): Promise<User | null>;
    getUserAnswer(id: bigint): Promise<UserAnswer | null>;
    getUserQuizAccess(id: bigint): Promise<UserQuizAccess | null>;
    getUserSubscription(id: bigint): Promise<UserSubscription | null>;
    grantQuizAccess(userId: UserId, quizId: bigint, accessType: AccessType, expiresAt: Timestamp | null): Promise<UserQuizAccess>;
    hasActiveSubscription(userId: UserId): Promise<boolean>;
    hasQuizAccess(userId: UserId, quizId: bigint): Promise<boolean>;
    listAllTransactions(): Promise<Array<Transaction>>;
    listCategories(): Promise<Array<Category>>;
    listOptionsByQuestion(questionId: bigint): Promise<Array<Option>>;
    listQuestions(): Promise<Array<Question>>;
    listQuestionsByQuiz(quizId: bigint): Promise<Array<QuizQuestion>>;
    listQuizAttemptsByQuiz(quizId: bigint): Promise<Array<QuizAttempt>>;
    listQuizAttemptsByUser(userId: UserId): Promise<Array<QuizAttempt>>;
    listQuizzes(): Promise<Array<Quiz>>;
    listQuizzesByCategory(categoryId: bigint): Promise<Array<Quiz>>;
    listSubscriptionPlans(): Promise<Array<SubscriptionPlan>>;
    listTransactionsByUser(userId: UserId): Promise<Array<Transaction>>;
    listUserAnswersByAttempt(quizAttemptId: bigint): Promise<Array<UserAnswer>>;
    listUserQuizAccess(userId: UserId): Promise<Array<UserQuizAccess>>;
    listUserSubscriptions(userId: UserId): Promise<Array<UserSubscription>>;
    listUsers(): Promise<Array<User>>;
    markQuizAsCompleted(id: bigint): Promise<UserQuizAccess | null>;
    markTransactionAsPaid(id: bigint, midtransTransactionId: string): Promise<Transaction | null>;
    removeQuestionFromQuiz(id: bigint): Promise<boolean>;
    startQuizAttempt(userId: UserId, quizId: bigint): Promise<QuizAttempt>;
    submitQuizAttempt(id: bigint, score: bigint, totalCorrect: bigint, totalWrong: bigint): Promise<QuizAttempt | null>;
    updateCategory(id: bigint, name: string, slug: string, description: string, icon: string | null): Promise<Category | null>;
    updateOption(id: bigint, questionId: bigint, optionText: string, isCorrect: boolean): Promise<Option | null>;
    updateQuestion(id: bigint, questionText: string, explanation: string, difficulty: Difficulty): Promise<Question | null>;
    updateQuiz(id: bigint, categoryId: bigint, title: string, slug: string, description: string, durationMinutes: bigint, totalQuestions: bigint, price: bigint, isActive: boolean): Promise<Quiz | null>;
    updateSubscriptionPlan(id: bigint, name: string, slug: string, description: string, price: bigint, durationDays: bigint, isActive: boolean): Promise<SubscriptionPlan | null>;
    updateTransactionStatus(id: bigint, status: PaymentStatus, midtransOrderId: string | null, midtransTransactionId: string | null): Promise<Transaction | null>;
    updateUser(id: UserId, name: string, email: string, role: Role, googleId: string | null, avatarUrl: string | null): Promise<User | null>;
}
