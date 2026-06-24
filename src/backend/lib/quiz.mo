import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Common "../types/common";
import Types "../types/quiz";

module {
  // === CATEGORY CRUD ===
  public func createCategory(
    categories : Map.Map<Nat, Types.Category>,
    state : { var nextId : Nat },
    name : Text,
    slug : Text,
    description : Text,
    icon : ?Text
  ) : Types.Category {
    let id = state.nextId;
    state.nextId += 1;
    let now = Time.now();
    let category : Types.Category = {
      id;
      name;
      slug;
      description;
      icon;
      createdAt = now;
      updatedAt = now;
    };
    categories.add(id, category);
    category
  };

  public func getCategory(categories : Map.Map<Nat, Types.Category>, id : Nat) : ?Types.Category {
    categories.get(id)
  };

  public func updateCategory(
    categories : Map.Map<Nat, Types.Category>,
    id : Nat,
    name : Text,
    slug : Text,
    description : Text,
    icon : ?Text
  ) : ?Types.Category {
    switch (categories.get(id)) {
      case (?existing) {
        let updated : Types.Category = {
          existing with
          name;
          slug;
          description;
          icon;
          updatedAt = Time.now();
        };
        categories.add(id, updated);
        ?updated
      };
      case null { null };
    }
  };

  public func deleteCategory(categories : Map.Map<Nat, Types.Category>, id : Nat) : Bool {
    categories.remove(id);
    true
  };

  public func listCategories(categories : Map.Map<Nat, Types.Category>) : [Types.Category] {
    categories.entries().map<(Nat, Types.Category), Types.Category>(func(_, c) { c }).toArray()
  };

  // === QUIZ CRUD ===
  public func createQuiz(
    quizzes : Map.Map<Nat, Types.Quiz>,
    state : { var nextId : Nat },
    categoryId : Nat,
    title : Text,
    slug : Text,
    description : Text,
    durationMinutes : Nat,
    totalQuestions : Nat,
    price : Nat
  ) : Types.Quiz {
    let id = state.nextId;
    state.nextId += 1;
    let now = Time.now();
    let quiz : Types.Quiz = {
      id;
      categoryId;
      title;
      slug;
      description;
      durationMinutes;
      totalQuestions;
      price;
      isActive = true;
      createdAt = now;
      updatedAt = now;
    };
    quizzes.add(id, quiz);
    quiz
  };

  public func getQuiz(quizzes : Map.Map<Nat, Types.Quiz>, id : Nat) : ?Types.Quiz {
    quizzes.get(id)
  };

  public func updateQuiz(
    quizzes : Map.Map<Nat, Types.Quiz>,
    id : Nat,
    categoryId : Nat,
    title : Text,
    slug : Text,
    description : Text,
    durationMinutes : Nat,
    totalQuestions : Nat,
    price : Nat,
    isActive : Bool
  ) : ?Types.Quiz {
    switch (quizzes.get(id)) {
      case (?existing) {
        let updated : Types.Quiz = {
          existing with
          categoryId;
          title;
          slug;
          description;
          durationMinutes;
          totalQuestions;
          price;
          isActive;
          updatedAt = Time.now();
        };
        quizzes.add(id, updated);
        ?updated
      };
      case null { null };
    }
  };

  public func deleteQuiz(quizzes : Map.Map<Nat, Types.Quiz>, id : Nat) : Bool {
    quizzes.remove(id);
    true
  };

  public func listQuizzes(quizzes : Map.Map<Nat, Types.Quiz>) : [Types.Quiz] {
    quizzes.entries().map<(Nat, Types.Quiz), Types.Quiz>(func(_, q) { q }).toArray()
  };

  public func listQuizzesByCategory(quizzes : Map.Map<Nat, Types.Quiz>, categoryId : Nat) : [Types.Quiz] {
    let filtered = quizzes.entries().filter(func(_, q) { q.categoryId == categoryId });
    filtered.map<(Nat, Types.Quiz), Types.Quiz>(func(_, q) { q }).toArray()
  };

  // === QUESTION CRUD ===
  public func createQuestion(
    questions : Map.Map<Nat, Types.Question>,
    state : { var nextId : Nat },
    questionText : Text,
    explanation : Text,
    difficulty : Common.Difficulty
  ) : Types.Question {
    let id = state.nextId;
    state.nextId += 1;
    let now = Time.now();
    let question : Types.Question = {
      id;
      questionText;
      explanation;
      difficulty;
      createdAt = now;
      updatedAt = now;
    };
    questions.add(id, question);
    question
  };

  public func getQuestion(questions : Map.Map<Nat, Types.Question>, id : Nat) : ?Types.Question {
    questions.get(id)
  };

  public func updateQuestion(
    questions : Map.Map<Nat, Types.Question>,
    id : Nat,
    questionText : Text,
    explanation : Text,
    difficulty : Common.Difficulty
  ) : ?Types.Question {
    switch (questions.get(id)) {
      case (?existing) {
        let updated : Types.Question = {
          existing with
          questionText;
          explanation;
          difficulty;
          updatedAt = Time.now();
        };
        questions.add(id, updated);
        ?updated
      };
      case null { null };
    }
  };

  public func deleteQuestion(questions : Map.Map<Nat, Types.Question>, id : Nat) : Bool {
    questions.remove(id);
    true
  };

  public func listQuestions(questions : Map.Map<Nat, Types.Question>) : [Types.Question] {
    questions.entries().map<(Nat, Types.Question), Types.Question>(func(_, q) { q }).toArray()
  };

  // === OPTION CRUD ===
  public func createOption(
    options : Map.Map<Nat, Types.Option>,
    state : { var nextId : Nat },
    questionId : Nat,
    optionText : Text,
    isCorrect : Bool
  ) : Types.Option {
    let id = state.nextId;
    state.nextId += 1;
    let now = Time.now();
    let option : Types.Option = {
      id;
      questionId;
      optionText;
      isCorrect;
      createdAt = now;
      updatedAt = now;
    };
    options.add(id, option);
    option
  };

  public func getOption(options : Map.Map<Nat, Types.Option>, id : Nat) : ?Types.Option {
    options.get(id)
  };

  public func updateOption(
    options : Map.Map<Nat, Types.Option>,
    id : Nat,
    questionId : Nat,
    optionText : Text,
    isCorrect : Bool
  ) : ?Types.Option {
    switch (options.get(id)) {
      case (?existing) {
        let updated : Types.Option = {
          existing with
          questionId;
          optionText;
          isCorrect;
          updatedAt = Time.now();
        };
        options.add(id, updated);
        ?updated
      };
      case null { null };
    }
  };

  public func deleteOption(options : Map.Map<Nat, Types.Option>, id : Nat) : Bool {
    options.remove(id);
    true
  };

  public func listOptionsByQuestion(options : Map.Map<Nat, Types.Option>, questionId : Nat) : [Types.Option] {
    let filtered = options.entries().filter(func(_, o) { o.questionId == questionId });
    filtered.map<(Nat, Types.Option), Types.Option>(func(_, o) { o }).toArray()
  };

  // === QUIZ_QUESTION JUNCTION CRUD ===
  public func addQuestionToQuiz(
    quizQuestions : Map.Map<Nat, Types.QuizQuestion>,
    state : { var nextId : Nat },
    quizId : Nat,
    questionId : Nat,
    questionOrder : Nat
  ) : Types.QuizQuestion {
    let id = state.nextId;
    state.nextId += 1;
    let quizQuestion : Types.QuizQuestion = {
      id;
      quizId;
      questionId;
      questionOrder;
    };
    quizQuestions.add(id, quizQuestion);
    quizQuestion
  };

  public func removeQuestionFromQuiz(quizQuestions : Map.Map<Nat, Types.QuizQuestion>, id : Nat) : Bool {
    quizQuestions.remove(id);
    true
  };

  public func listQuestionsByQuiz(quizQuestions : Map.Map<Nat, Types.QuizQuestion>, quizId : Nat) : [Types.QuizQuestion] {
    let filtered = quizQuestions.entries().filter(func(_, qq) { qq.quizId == quizId });
    filtered.map<(Nat, Types.QuizQuestion), Types.QuizQuestion>(func(_, qq) { qq }).toArray()
  };

  // === SUBSCRIPTION PLAN CRUD ===
  public func createSubscriptionPlan(
    subscriptionPlans : Map.Map<Nat, Types.SubscriptionPlan>,
    state : { var nextId : Nat },
    name : Text,
    slug : Text,
    description : Text,
    price : Nat,
    durationDays : Nat
  ) : Types.SubscriptionPlan {
    let id = state.nextId;
    state.nextId += 1;
    let now = Time.now();
    let plan : Types.SubscriptionPlan = {
      id;
      name;
      slug;
      description;
      price;
      durationDays;
      isActive = true;
      createdAt = now;
      updatedAt = now;
    };
    subscriptionPlans.add(id, plan);
    plan
  };

  public func getSubscriptionPlan(subscriptionPlans : Map.Map<Nat, Types.SubscriptionPlan>, id : Nat) : ?Types.SubscriptionPlan {
    subscriptionPlans.get(id)
  };

  public func updateSubscriptionPlan(
    subscriptionPlans : Map.Map<Nat, Types.SubscriptionPlan>,
    id : Nat,
    name : Text,
    slug : Text,
    description : Text,
    price : Nat,
    durationDays : Nat,
    isActive : Bool
  ) : ?Types.SubscriptionPlan {
    switch (subscriptionPlans.get(id)) {
      case (?existing) {
        let updated : Types.SubscriptionPlan = {
          existing with
          name;
          slug;
          description;
          price;
          durationDays;
          isActive;
          updatedAt = Time.now();
        };
        subscriptionPlans.add(id, updated);
        ?updated
      };
      case null { null };
    }
  };

  public func deleteSubscriptionPlan(subscriptionPlans : Map.Map<Nat, Types.SubscriptionPlan>, id : Nat) : Bool {
    subscriptionPlans.remove(id);
    true
  };

  public func listSubscriptionPlans(subscriptionPlans : Map.Map<Nat, Types.SubscriptionPlan>) : [Types.SubscriptionPlan] {
    subscriptionPlans.entries().map<(Nat, Types.SubscriptionPlan), Types.SubscriptionPlan>(func(_, p) { p }).toArray()
  };

  // === USER QUIZ ACCESS ===
  public func grantQuizAccess(
    userQuizAccess : Map.Map<Nat, Types.UserQuizAccess>,
    state : { var nextId : Nat },
    userId : Common.UserId,
    quizId : Nat,
    accessType : Common.AccessType,
    expiresAt : ?Common.Timestamp
  ) : Types.UserQuizAccess {
    let id = state.nextId;
    state.nextId += 1;
    let now = Time.now();
    let access : Types.UserQuizAccess = {
      id;
      userId;
      quizId;
      accessType;
      purchasedAt = now;
      expiresAt;
      isCompleted = false;
      completedAt = null;
      createdAt = now;
      updatedAt = now;
    };
    userQuizAccess.add(id, access);
    access
  };

  public func getUserQuizAccess(userQuizAccess : Map.Map<Nat, Types.UserQuizAccess>, id : Nat) : ?Types.UserQuizAccess {
    userQuizAccess.get(id)
  };

  public func listUserQuizAccess(userQuizAccess : Map.Map<Nat, Types.UserQuizAccess>, userId : Common.UserId) : [Types.UserQuizAccess] {
    let filtered = userQuizAccess.entries().filter(func(_, a) { Principal.equal(a.userId, userId) });
    filtered.map<(Nat, Types.UserQuizAccess), Types.UserQuizAccess>(func(_, a) { a }).toArray()
  };

  public func markQuizAsCompleted(userQuizAccess : Map.Map<Nat, Types.UserQuizAccess>, id : Nat) : ?Types.UserQuizAccess {
    switch (userQuizAccess.get(id)) {
      case (?existing) {
        let updated : Types.UserQuizAccess = {
          existing with
          isCompleted = true;
          completedAt = ?Time.now();
          updatedAt = Time.now();
        };
        userQuizAccess.add(id, updated);
        ?updated
      };
      case null { null };
    }
  };

  public func hasQuizAccess(
    userQuizAccess : Map.Map<Nat, Types.UserQuizAccess>,
    userSubscriptions : Map.Map<Nat, Types.UserSubscription>,
    userId : Common.UserId,
    quizId : Nat
  ) : Bool {
    let now = Time.now();

    // Check single purchase access
    let hasSingleAccess = userQuizAccess.entries().find<(Nat, Types.UserQuizAccess)>(
      func(_, a) {
        Principal.equal(a.userId, userId) and a.quizId == quizId
      }
    ) != null;

    if (hasSingleAccess) {
      return true;
    };

    // Check active subscription
    let hasSub = userSubscriptions.entries().find<(Nat, Types.UserSubscription)>(
      func(_, s) {
        Principal.equal(s.userId, userId) and s.isActive and s.expiresAt > now
      }
    ) != null;

    hasSub
  };

  // === USER SUBSCRIPTION ===
  public func createUserSubscription(
    userSubscriptions : Map.Map<Nat, Types.UserSubscription>,
    state : { var nextId : Nat },
    userId : Common.UserId,
    subscriptionPlanId : Nat,
    startedAt : Common.Timestamp,
    expiresAt : Common.Timestamp
  ) : Types.UserSubscription {
    let id = state.nextId;
    state.nextId += 1;
    let now = Time.now();
    let subscription : Types.UserSubscription = {
      id;
      userId;
      subscriptionPlanId;
      startedAt;
      expiresAt;
      isActive = true;
      createdAt = now;
      updatedAt = now;
    };
    userSubscriptions.add(id, subscription);
    subscription
  };

  public func getUserSubscription(userSubscriptions : Map.Map<Nat, Types.UserSubscription>, id : Nat) : ?Types.UserSubscription {
    userSubscriptions.get(id)
  };

  public func listUserSubscriptions(userSubscriptions : Map.Map<Nat, Types.UserSubscription>, userId : Common.UserId) : [Types.UserSubscription] {
    let filtered = userSubscriptions.entries().filter(func(_, s) { Principal.equal(s.userId, userId) });
    filtered.map<(Nat, Types.UserSubscription), Types.UserSubscription>(func(_, s) { s }).toArray()
  };

  public func deactivateSubscription(userSubscriptions : Map.Map<Nat, Types.UserSubscription>, id : Nat) : ?Types.UserSubscription {
    switch (userSubscriptions.get(id)) {
      case (?existing) {
        let updated : Types.UserSubscription = {
          existing with
          isActive = false;
          updatedAt = Time.now();
        };
        userSubscriptions.add(id, updated);
        ?updated
      };
      case null { null };
    }
  };

  public func hasActiveSubscription(userSubscriptions : Map.Map<Nat, Types.UserSubscription>, userId : Common.UserId) : Bool {
    let now = Time.now();
    userSubscriptions.entries().find<(Nat, Types.UserSubscription)>(
      func(_, s) {
        Principal.equal(s.userId, userId) and s.isActive and s.expiresAt > now
      }
    ) != null
  };

  // === QUIZ ATTEMPT ===
  public func startQuizAttempt(
    quizAttempts : Map.Map<Nat, Types.QuizAttempt>,
    state : { var nextId : Nat },
    userId : Common.UserId,
    quizId : Nat
  ) : Types.QuizAttempt {
    let id = state.nextId;
    state.nextId += 1;
    let now = Time.now();
    let attempt : Types.QuizAttempt = {
      id;
      userId;
      quizId;
      startedAt = now;
      submittedAt = null;
      score = null;
      totalCorrect = null;
      totalWrong = null;
      status = #inProgress;
      createdAt = now;
      updatedAt = now;
    };
    quizAttempts.add(id, attempt);
    attempt
  };

  public func getQuizAttempt(quizAttempts : Map.Map<Nat, Types.QuizAttempt>, id : Nat) : ?Types.QuizAttempt {
    quizAttempts.get(id)
  };

  public func submitQuizAttempt(
    quizAttempts : Map.Map<Nat, Types.QuizAttempt>,
    id : Nat,
    score : Nat,
    totalCorrect : Nat,
    totalWrong : Nat
  ) : ?Types.QuizAttempt {
    switch (quizAttempts.get(id)) {
      case (?existing) {
        let updated : Types.QuizAttempt = {
          existing with
          submittedAt = ?Time.now();
          score = ?score;
          totalCorrect = ?totalCorrect;
          totalWrong = ?totalWrong;
          status = #completed;
          updatedAt = Time.now();
        };
        quizAttempts.add(id, updated);
        ?updated
      };
      case null { null };
    }
  };

  public func listQuizAttemptsByUser(quizAttempts : Map.Map<Nat, Types.QuizAttempt>, userId : Common.UserId) : [Types.QuizAttempt] {
    let filtered = quizAttempts.entries().filter(func(_, a) { Principal.equal(a.userId, userId) });
    filtered.map<(Nat, Types.QuizAttempt), Types.QuizAttempt>(func(_, a) { a }).toArray()
  };

  public func listQuizAttemptsByQuiz(quizAttempts : Map.Map<Nat, Types.QuizAttempt>, quizId : Nat) : [Types.QuizAttempt] {
    let filtered = quizAttempts.entries().filter(func(_, a) { a.quizId == quizId });
    filtered.map<(Nat, Types.QuizAttempt), Types.QuizAttempt>(func(_, a) { a }).toArray()
  };

  // === USER ANSWER ===
  public func createUserAnswer(
    userAnswers : Map.Map<Nat, Types.UserAnswer>,
    state : { var nextId : Nat },
    quizAttemptId : Nat,
    questionId : Nat,
    selectedOptionId : Nat,
    isCorrect : Bool
  ) : Types.UserAnswer {
    let id = state.nextId;
    state.nextId += 1;
    let now = Time.now();
    let answer : Types.UserAnswer = {
      id;
      quizAttemptId;
      questionId;
      selectedOptionId;
      isCorrect;
      createdAt = now;
      updatedAt = now;
    };
    userAnswers.add(id, answer);
    answer
  };

  public func getUserAnswer(userAnswers : Map.Map<Nat, Types.UserAnswer>, id : Nat) : ?Types.UserAnswer {
    userAnswers.get(id)
  };

  public func listUserAnswersByAttempt(userAnswers : Map.Map<Nat, Types.UserAnswer>, quizAttemptId : Nat) : [Types.UserAnswer] {
    let filtered = userAnswers.entries().filter(func(_, a) { a.quizAttemptId == quizAttemptId });
    filtered.map<(Nat, Types.UserAnswer), Types.UserAnswer>(func(_, a) { a }).toArray()
  };

  // === TRANSACTION ===
  public func createTransaction(
    transactions : Map.Map<Nat, Types.Transaction>,
    state : { var nextId : Nat },
    userId : Common.UserId,
    transactionType : Common.TransactionType,
    itemId : Nat,
    amount : Nat,
    paymentMethod : Common.PaymentMethod
  ) : Types.Transaction {
    let id = state.nextId;
    state.nextId += 1;
    let now = Time.now();
    let transaction : Types.Transaction = {
      id;
      userId;
      transactionType;
      itemId;
      amount;
      paymentMethod;
      paymentStatus = #pending;
      midtransOrderId = null;
      midtransTransactionId = null;
      paidAt = null;
      createdAt = now;
      updatedAt = now;
    };
    transactions.add(id, transaction);
    transaction
  };

  public func getTransaction(transactions : Map.Map<Nat, Types.Transaction>, id : Nat) : ?Types.Transaction {
    transactions.get(id)
  };

  public func updateTransactionStatus(
    transactions : Map.Map<Nat, Types.Transaction>,
    id : Nat,
    status : Common.PaymentStatus,
    midtransOrderId : ?Text,
    midtransTransactionId : ?Text
  ) : ?Types.Transaction {
    switch (transactions.get(id)) {
      case (?existing) {
        let updated : Types.Transaction = {
          existing with
          paymentStatus = status;
          midtransOrderId = switch (midtransOrderId) { case (?v) ?v; case null { existing.midtransOrderId } };
          midtransTransactionId = switch (midtransTransactionId) { case (?v) ?v; case null { existing.midtransTransactionId } };
          updatedAt = Time.now();
        };
        transactions.add(id, updated);
        ?updated
      };
      case null { null };
    }
  };

  public func markTransactionAsPaid(
    transactions : Map.Map<Nat, Types.Transaction>,
    id : Nat,
    midtransTransactionId : Text
  ) : ?Types.Transaction {
    switch (transactions.get(id)) {
      case (?existing) {
        let updated : Types.Transaction = {
          existing with
          paymentStatus = #paid;
          midtransTransactionId = ?midtransTransactionId;
          paidAt = ?Time.now();
          updatedAt = Time.now();
        };
        transactions.add(id, updated);
        ?updated
      };
      case null { null };
    }
  };

  public func listTransactionsByUser(transactions : Map.Map<Nat, Types.Transaction>, userId : Common.UserId) : [Types.Transaction] {
    let filtered = transactions.entries().filter(func(_, t) { Principal.equal(t.userId, userId) });
    filtered.map<(Nat, Types.Transaction), Types.Transaction>(func(_, t) { t }).toArray()
  };

  public func listAllTransactions(transactions : Map.Map<Nat, Types.Transaction>) : [Types.Transaction] {
    transactions.entries().map<(Nat, Types.Transaction), Types.Transaction>(func(_, t) { t }).toArray()
  };

  // === USER CRUD ===
  public func createUser(
    users : Map.Map<Principal, Types.User>,
    id : Common.UserId,
    name : Text,
    email : Text,
    role : Common.Role,
    googleId : ?Text,
    avatarUrl : ?Text
  ) : Types.User {
    let now = Time.now();
    let user : Types.User = {
      id;
      name;
      email;
      role;
      googleId;
      avatarUrl;
      createdAt = now;
      updatedAt = now;
    };
    users.add(id, user);
    user
  };

  public func getUser(users : Map.Map<Principal, Types.User>, id : Common.UserId) : ?Types.User {
    users.get(id)
  };

  public func updateUser(
    users : Map.Map<Principal, Types.User>,
    id : Common.UserId,
    name : Text,
    email : Text,
    role : Common.Role,
    googleId : ?Text,
    avatarUrl : ?Text
  ) : ?Types.User {
    switch (users.get(id)) {
      case (?existing) {
        let updated : Types.User = {
          existing with
          name;
          email;
          role;
          googleId;
          avatarUrl;
          updatedAt = Time.now();
        };
        users.add(id, updated);
        ?updated
      };
      case null { null };
    }
  };

  public func deleteUser(users : Map.Map<Principal, Types.User>, id : Common.UserId) : Bool {
    users.remove(id);
    true
  };

  public func listUsers(users : Map.Map<Principal, Types.User>) : [Types.User] {
    users.entries().map<(Principal, Types.User), Types.User>(func(_, u) { u }).toArray()
  };

  // === STATISTICS ===
  public func getTotalUsers(users : Map.Map<Principal, Types.User>) : Nat {
    users.size()
  };

  public func getTotalRevenue(transactions : Map.Map<Nat, Types.Transaction>) : Nat {
    var total = 0;
    for ((_, t) in transactions.entries()) {
      if (t.paymentStatus == #paid) {
        total += t.amount;
      };
    };
    total
  };

  public func getRecentTransactions(transactions : Map.Map<Nat, Types.Transaction>, limit : Nat) : [Types.Transaction] {
    let all = transactions.entries().map(func(_, t) { t }).toArray();
    // Sort by createdAt descending (newest first)
    let sorted = all.sort(func(a, b) { Int.compare(b.createdAt, a.createdAt) });
    let resultSize = if (sorted.size() > limit) { limit } else { sorted.size() };
    sorted.sliceToArray<Types.Transaction>(0, resultSize)
  };
}
