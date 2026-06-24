import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import Types "../types/quiz";
import QuizLib "../lib/quiz";

mixin (
  categories : Map.Map<Nat, Types.Category>,
  quizzes : Map.Map<Nat, Types.Quiz>,
  questions : Map.Map<Nat, Types.Question>,
  options : Map.Map<Nat, Types.Option>,
  quizQuestions : Map.Map<Nat, Types.QuizQuestion>,
  subscriptionPlans : Map.Map<Nat, Types.SubscriptionPlan>,
  userQuizAccess : Map.Map<Nat, Types.UserQuizAccess>,
  userSubscriptions : Map.Map<Nat, Types.UserSubscription>,
  quizAttempts : Map.Map<Nat, Types.QuizAttempt>,
  userAnswers : Map.Map<Nat, Types.UserAnswer>,
  transactions : Map.Map<Nat, Types.Transaction>,
  users : Map.Map<Principal, Types.User>,
  state : { var nextId : Nat }
) {
  // === ADMIN HELPER ===
  func requireAdmin(caller : Principal) {
    switch (users.get(caller)) {
      case (?user) {
        switch (user.role) {
          case (#admin) {};
          case _ { Runtime.trap("Akses ditolak: hanya admin yang diizinkan") };
        };
      };
      case null { Runtime.trap("User tidak ditemukan") };
    };
  };

  func requireUser(caller : Principal) {
    if (caller.isAnonymous()) {
      Runtime.trap("Akses ditolak: harus login terlebih dahulu");
    };
  };

  // === CATEGORY PUBLIC API ===
  public shared ({ caller }) func createCategory(name : Text, slug : Text, description : Text, icon : ?Text) : async Types.Category {
    requireAdmin(caller);
    QuizLib.createCategory(categories, state, name, slug, description, icon)
  };

  public query func getCategory(id : Nat) : async ?Types.Category {
    QuizLib.getCategory(categories, id)
  };

  public shared ({ caller }) func updateCategory(id : Nat, name : Text, slug : Text, description : Text, icon : ?Text) : async ?Types.Category {
    requireAdmin(caller);
    QuizLib.updateCategory(categories, id, name, slug, description, icon)
  };

  public shared ({ caller }) func deleteCategory(id : Nat) : async Bool {
    requireAdmin(caller);
    QuizLib.deleteCategory(categories, id)
  };

  public query func listCategories() : async [Types.Category] {
    QuizLib.listCategories(categories)
  };

  // === QUIZ PUBLIC API ===
  public shared ({ caller }) func createQuiz(categoryId : Nat, title : Text, slug : Text, description : Text, durationMinutes : Nat, totalQuestions : Nat, price : Nat) : async Types.Quiz {
    requireAdmin(caller);
    QuizLib.createQuiz(quizzes, state, categoryId, title, slug, description, durationMinutes, totalQuestions, price)
  };

  public query func getQuiz(id : Nat) : async ?Types.Quiz {
    QuizLib.getQuiz(quizzes, id)
  };

  public shared ({ caller }) func updateQuiz(id : Nat, categoryId : Nat, title : Text, slug : Text, description : Text, durationMinutes : Nat, totalQuestions : Nat, price : Nat, isActive : Bool) : async ?Types.Quiz {
    requireAdmin(caller);
    QuizLib.updateQuiz(quizzes, id, categoryId, title, slug, description, durationMinutes, totalQuestions, price, isActive)
  };

  public shared ({ caller }) func deleteQuiz(id : Nat) : async Bool {
    requireAdmin(caller);
    QuizLib.deleteQuiz(quizzes, id)
  };

  public query func listQuizzes() : async [Types.Quiz] {
    QuizLib.listQuizzes(quizzes)
  };

  public query func listQuizzesByCategory(categoryId : Nat) : async [Types.Quiz] {
    QuizLib.listQuizzesByCategory(quizzes, categoryId)
  };

  // === QUESTION PUBLIC API ===
  public shared ({ caller }) func createQuestion(questionText : Text, explanation : Text, difficulty : Common.Difficulty) : async Types.Question {
    requireAdmin(caller);
    QuizLib.createQuestion(questions, state, questionText, explanation, difficulty)
  };

  public query func getQuestion(id : Nat) : async ?Types.Question {
    QuizLib.getQuestion(questions, id)
  };

  public shared ({ caller }) func updateQuestion(id : Nat, questionText : Text, explanation : Text, difficulty : Common.Difficulty) : async ?Types.Question {
    requireAdmin(caller);
    QuizLib.updateQuestion(questions, id, questionText, explanation, difficulty)
  };

  public shared ({ caller }) func deleteQuestion(id : Nat) : async Bool {
    requireAdmin(caller);
    QuizLib.deleteQuestion(questions, id)
  };

  public query func listQuestions() : async [Types.Question] {
    QuizLib.listQuestions(questions)
  };

  // === OPTION PUBLIC API ===
  public shared ({ caller }) func createOption(questionId : Nat, optionText : Text, isCorrect : Bool) : async Types.Option {
    requireAdmin(caller);
    QuizLib.createOption(options, state, questionId, optionText, isCorrect)
  };

  public query func getOption(id : Nat) : async ?Types.Option {
    QuizLib.getOption(options, id)
  };

  public shared ({ caller }) func updateOption(id : Nat, questionId : Nat, optionText : Text, isCorrect : Bool) : async ?Types.Option {
    requireAdmin(caller);
    QuizLib.updateOption(options, id, questionId, optionText, isCorrect)
  };

  public shared ({ caller }) func deleteOption(id : Nat) : async Bool {
    requireAdmin(caller);
    QuizLib.deleteOption(options, id)
  };

  public query func listOptionsByQuestion(questionId : Nat) : async [Types.Option] {
    QuizLib.listOptionsByQuestion(options, questionId)
  };

  // === QUIZ_QUESTION PUBLIC API ===
  public shared ({ caller }) func addQuestionToQuiz(quizId : Nat, questionId : Nat, questionOrder : Nat) : async Types.QuizQuestion {
    requireAdmin(caller);
    QuizLib.addQuestionToQuiz(quizQuestions, state, quizId, questionId, questionOrder)
  };

  public shared ({ caller }) func removeQuestionFromQuiz(id : Nat) : async Bool {
    requireAdmin(caller);
    QuizLib.removeQuestionFromQuiz(quizQuestions, id)
  };

  public query func listQuestionsByQuiz(quizId : Nat) : async [Types.QuizQuestion] {
    QuizLib.listQuestionsByQuiz(quizQuestions, quizId)
  };

  // === SUBSCRIPTION PLAN PUBLIC API ===
  public shared ({ caller }) func createSubscriptionPlan(name : Text, slug : Text, description : Text, price : Nat, durationDays : Nat) : async Types.SubscriptionPlan {
    requireAdmin(caller);
    QuizLib.createSubscriptionPlan(subscriptionPlans, state, name, slug, description, price, durationDays)
  };

  public query func getSubscriptionPlan(id : Nat) : async ?Types.SubscriptionPlan {
    QuizLib.getSubscriptionPlan(subscriptionPlans, id)
  };

  public shared ({ caller }) func updateSubscriptionPlan(id : Nat, name : Text, slug : Text, description : Text, price : Nat, durationDays : Nat, isActive : Bool) : async ?Types.SubscriptionPlan {
    requireAdmin(caller);
    QuizLib.updateSubscriptionPlan(subscriptionPlans, id, name, slug, description, price, durationDays, isActive)
  };

  public shared ({ caller }) func deleteSubscriptionPlan(id : Nat) : async Bool {
    requireAdmin(caller);
    QuizLib.deleteSubscriptionPlan(subscriptionPlans, id)
  };

  public query func listSubscriptionPlans() : async [Types.SubscriptionPlan] {
    QuizLib.listSubscriptionPlans(subscriptionPlans)
  };

  // === USER QUIZ ACCESS PUBLIC API ===
  public shared ({ caller }) func grantQuizAccess(userId : Common.UserId, quizId : Nat, accessType : Common.AccessType, expiresAt : ?Common.Timestamp) : async Types.UserQuizAccess {
    requireAdmin(caller);
    QuizLib.grantQuizAccess(userQuizAccess, state, userId, quizId, accessType, expiresAt)
  };

  public query func getUserQuizAccess(id : Nat) : async ?Types.UserQuizAccess {
    QuizLib.getUserQuizAccess(userQuizAccess, id)
  };

  public query func listUserQuizAccess(userId : Common.UserId) : async [Types.UserQuizAccess] {
    QuizLib.listUserQuizAccess(userQuizAccess, userId)
  };

  public shared ({ caller }) func markQuizAsCompleted(id : Nat) : async ?Types.UserQuizAccess {
    requireUser(caller);
    QuizLib.markQuizAsCompleted(userQuizAccess, id)
  };

  public query func hasQuizAccess(userId : Common.UserId, quizId : Nat) : async Bool {
    QuizLib.hasQuizAccess(userQuizAccess, userSubscriptions, userId, quizId)
  };

  // === USER SUBSCRIPTION PUBLIC API ===
  public shared ({ caller }) func createUserSubscription(userId : Common.UserId, subscriptionPlanId : Nat, startedAt : Common.Timestamp, expiresAt : Common.Timestamp) : async Types.UserSubscription {
    requireAdmin(caller);
    QuizLib.createUserSubscription(userSubscriptions, state, userId, subscriptionPlanId, startedAt, expiresAt)
  };

  public query func getUserSubscription(id : Nat) : async ?Types.UserSubscription {
    QuizLib.getUserSubscription(userSubscriptions, id)
  };

  public query func listUserSubscriptions(userId : Common.UserId) : async [Types.UserSubscription] {
    QuizLib.listUserSubscriptions(userSubscriptions, userId)
  };

  public shared ({ caller }) func deactivateSubscription(id : Nat) : async ?Types.UserSubscription {
    requireAdmin(caller);
    QuizLib.deactivateSubscription(userSubscriptions, id)
  };

  public query func hasActiveSubscription(userId : Common.UserId) : async Bool {
    QuizLib.hasActiveSubscription(userSubscriptions, userId)
  };

  // === QUIZ ATTEMPT PUBLIC API ===
  public shared ({ caller }) func startQuizAttempt(userId : Common.UserId, quizId : Nat) : async Types.QuizAttempt {
    requireUser(caller);
    QuizLib.startQuizAttempt(quizAttempts, state, userId, quizId)
  };

  public query func getQuizAttempt(id : Nat) : async ?Types.QuizAttempt {
    QuizLib.getQuizAttempt(quizAttempts, id)
  };

  public shared ({ caller }) func submitQuizAttempt(id : Nat, score : Nat, totalCorrect : Nat, totalWrong : Nat) : async ?Types.QuizAttempt {
    requireUser(caller);
    QuizLib.submitQuizAttempt(quizAttempts, id, score, totalCorrect, totalWrong)
  };

  public query func listQuizAttemptsByUser(userId : Common.UserId) : async [Types.QuizAttempt] {
    QuizLib.listQuizAttemptsByUser(quizAttempts, userId)
  };

  public query func listQuizAttemptsByQuiz(quizId : Nat) : async [Types.QuizAttempt] {
    QuizLib.listQuizAttemptsByQuiz(quizAttempts, quizId)
  };

  // === USER ANSWER PUBLIC API ===
  public shared ({ caller }) func createUserAnswer(quizAttemptId : Nat, questionId : Nat, selectedOptionId : Nat, isCorrect : Bool) : async Types.UserAnswer {
    requireUser(caller);
    QuizLib.createUserAnswer(userAnswers, state, quizAttemptId, questionId, selectedOptionId, isCorrect)
  };

  public query func getUserAnswer(id : Nat) : async ?Types.UserAnswer {
    QuizLib.getUserAnswer(userAnswers, id)
  };

  public query func listUserAnswersByAttempt(quizAttemptId : Nat) : async [Types.UserAnswer] {
    QuizLib.listUserAnswersByAttempt(userAnswers, quizAttemptId)
  };

  // === TRANSACTION PUBLIC API ===
  public shared ({ caller }) func createTransaction(userId : Common.UserId, transactionType : Common.TransactionType, itemId : Nat, amount : Nat, paymentMethod : Common.PaymentMethod) : async Types.Transaction {
    requireUser(caller);
    QuizLib.createTransaction(transactions, state, userId, transactionType, itemId, amount, paymentMethod)
  };

  public query func getTransaction(id : Nat) : async ?Types.Transaction {
    QuizLib.getTransaction(transactions, id)
  };

  public shared ({ caller }) func updateTransactionStatus(id : Nat, status : Common.PaymentStatus, midtransOrderId : ?Text, midtransTransactionId : ?Text) : async ?Types.Transaction {
    requireAdmin(caller);
    QuizLib.updateTransactionStatus(transactions, id, status, midtransOrderId, midtransTransactionId)
  };

  public shared ({ caller }) func markTransactionAsPaid(id : Nat, midtransTransactionId : Text) : async ?Types.Transaction {
    requireAdmin(caller);
    QuizLib.markTransactionAsPaid(transactions, id, midtransTransactionId)
  };

  public query func listTransactionsByUser(userId : Common.UserId) : async [Types.Transaction] {
    QuizLib.listTransactionsByUser(transactions, userId)
  };

  public query func listAllTransactions() : async [Types.Transaction] {
    QuizLib.listAllTransactions(transactions)
  };

  // === USER PUBLIC API ===
  public shared ({ caller }) func createUser(id : Common.UserId, name : Text, email : Text, role : Common.Role, googleId : ?Text, avatarUrl : ?Text) : async Types.User {
    requireAdmin(caller);
    QuizLib.createUser(users, id, name, email, role, googleId, avatarUrl)
  };

  public query func getUser(id : Common.UserId) : async ?Types.User {
    QuizLib.getUser(users, id)
  };

  public shared ({ caller }) func updateUser(id : Common.UserId, name : Text, email : Text, role : Common.Role, googleId : ?Text, avatarUrl : ?Text) : async ?Types.User {
    requireUser(caller);
    // Users can only update their own profile unless they are admin
    switch (users.get(caller)) {
      case (?currentUser) {
        switch (currentUser.role) {
          case (#admin) {};
          case _ {
            if (not Principal.equal(caller, id)) {
              Runtime.trap("Akses ditolak: hanya bisa mengubah profil sendiri");
            };
          };
        };
      };
      case null { Runtime.trap("User tidak ditemukan") };
    };
    QuizLib.updateUser(users, id, name, email, role, googleId, avatarUrl)
  };

  public shared ({ caller }) func deleteUser(id : Common.UserId) : async Bool {
    requireAdmin(caller);
    QuizLib.deleteUser(users, id)
  };

  public query func listUsers() : async [Types.User] {
    QuizLib.listUsers(users)
  };

  // === STATISTICS PUBLIC API ===
  public query func getTotalUsers() : async Nat {
    QuizLib.getTotalUsers(users)
  };

  public query func getTotalRevenue() : async Nat {
    QuizLib.getTotalRevenue(transactions)
  };

  public query func getRecentTransactions(limit : Nat) : async [Types.Transaction] {
    QuizLib.getRecentTransactions(transactions, limit)
  };
}
