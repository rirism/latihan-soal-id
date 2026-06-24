import Map "mo:core/Map";
import Principal "mo:core/Principal";

module {
  // OldActor: empty for fresh install
  type OldActor = {};

  // NewActor: all stable fields declared in main.mo
  type NewActor = {
    categories : Map.Map<Nat, {
      id : Nat;
      name : Text;
      slug : Text;
      description : Text;
      icon : ?Text;
      createdAt : Int;
      updatedAt : Int;
    }>;
    quizzes : Map.Map<Nat, {
      id : Nat;
      categoryId : Nat;
      title : Text;
      slug : Text;
      description : Text;
      durationMinutes : Nat;
      totalQuestions : Nat;
      price : Nat;
      isActive : Bool;
      createdAt : Int;
      updatedAt : Int;
    }>;
    questions : Map.Map<Nat, {
      id : Nat;
      questionText : Text;
      explanation : Text;
      difficulty : { #easy; #medium; #hard };
      createdAt : Int;
      updatedAt : Int;
    }>;
    options : Map.Map<Nat, {
      id : Nat;
      questionId : Nat;
      optionText : Text;
      isCorrect : Bool;
      createdAt : Int;
      updatedAt : Int;
    }>;
    quizQuestions : Map.Map<Nat, {
      id : Nat;
      quizId : Nat;
      questionId : Nat;
      questionOrder : Nat;
    }>;
    subscriptionPlans : Map.Map<Nat, {
      id : Nat;
      name : Text;
      slug : Text;
      description : Text;
      price : Nat;
      durationDays : Nat;
      isActive : Bool;
      createdAt : Int;
      updatedAt : Int;
    }>;
    userQuizAccess : Map.Map<Nat, {
      id : Nat;
      userId : Principal;
      quizId : Nat;
      accessType : { #single; #subscription };
      purchasedAt : Int;
      expiresAt : ?Int;
      isCompleted : Bool;
      completedAt : ?Int;
      createdAt : Int;
      updatedAt : Int;
    }>;
    userSubscriptions : Map.Map<Nat, {
      id : Nat;
      userId : Principal;
      subscriptionPlanId : Nat;
      startedAt : Int;
      expiresAt : Int;
      isActive : Bool;
      createdAt : Int;
      updatedAt : Int;
    }>;
    quizAttempts : Map.Map<Nat, {
      id : Nat;
      userId : Principal;
      quizId : Nat;
      startedAt : Int;
      submittedAt : ?Int;
      score : ?Nat;
      totalCorrect : ?Nat;
      totalWrong : ?Nat;
      status : { #inProgress; #completed };
      createdAt : Int;
      updatedAt : Int;
    }>;
    userAnswers : Map.Map<Nat, {
      id : Nat;
      quizAttemptId : Nat;
      questionId : Nat;
      selectedOptionId : Nat;
      isCorrect : Bool;
      createdAt : Int;
      updatedAt : Int;
    }>;
    transactions : Map.Map<Nat, {
      id : Nat;
      userId : Principal;
      transactionType : { #quiz; #subscription };
      itemId : Nat;
      amount : Nat;
      paymentMethod : { #qris; #virtualAccount };
      paymentStatus : { #pending; #paid; #failed; #cancelled };
      midtransOrderId : ?Text;
      midtransTransactionId : ?Text;
      paidAt : ?Int;
      createdAt : Int;
      updatedAt : Int;
    }>;
    users : Map.Map<Principal, {
      id : Principal;
      name : Text;
      email : Text;
      role : { #guest; #user; #admin };
      googleId : ?Text;
      avatarUrl : ?Text;
      createdAt : Int;
      updatedAt : Int;
    }>;
    state : { var nextId : Nat };
  };

  public func migration(_old : OldActor) : NewActor {
    {
      categories = Map.empty<Nat, {
        id : Nat;
        name : Text;
        slug : Text;
        description : Text;
        icon : ?Text;
        createdAt : Int;
        updatedAt : Int;
      }>();
      quizzes = Map.empty<Nat, {
        id : Nat;
        categoryId : Nat;
        title : Text;
        slug : Text;
        description : Text;
        durationMinutes : Nat;
        totalQuestions : Nat;
        price : Nat;
        isActive : Bool;
        createdAt : Int;
        updatedAt : Int;
      }>();
      questions = Map.empty<Nat, {
        id : Nat;
        questionText : Text;
        explanation : Text;
        difficulty : { #easy; #medium; #hard };
        createdAt : Int;
        updatedAt : Int;
      }>();
      options = Map.empty<Nat, {
        id : Nat;
        questionId : Nat;
        optionText : Text;
        isCorrect : Bool;
        createdAt : Int;
        updatedAt : Int;
      }>();
      quizQuestions = Map.empty<Nat, {
        id : Nat;
        quizId : Nat;
        questionId : Nat;
        questionOrder : Nat;
      }>();
      subscriptionPlans = Map.empty<Nat, {
        id : Nat;
        name : Text;
        slug : Text;
        description : Text;
        price : Nat;
        durationDays : Nat;
        isActive : Bool;
        createdAt : Int;
        updatedAt : Int;
      }>();
      userQuizAccess = Map.empty<Nat, {
        id : Nat;
        userId : Principal;
        quizId : Nat;
        accessType : { #single; #subscription };
        purchasedAt : Int;
        expiresAt : ?Int;
        isCompleted : Bool;
        completedAt : ?Int;
        createdAt : Int;
        updatedAt : Int;
      }>();
      userSubscriptions = Map.empty<Nat, {
        id : Nat;
        userId : Principal;
        subscriptionPlanId : Nat;
        startedAt : Int;
        expiresAt : Int;
        isActive : Bool;
        createdAt : Int;
        updatedAt : Int;
      }>();
      quizAttempts = Map.empty<Nat, {
        id : Nat;
        userId : Principal;
        quizId : Nat;
        startedAt : Int;
        submittedAt : ?Int;
        score : ?Nat;
        totalCorrect : ?Nat;
        totalWrong : ?Nat;
        status : { #inProgress; #completed };
        createdAt : Int;
        updatedAt : Int;
      }>();
      userAnswers = Map.empty<Nat, {
        id : Nat;
        quizAttemptId : Nat;
        questionId : Nat;
        selectedOptionId : Nat;
        isCorrect : Bool;
        createdAt : Int;
        updatedAt : Int;
      }>();
      transactions = Map.empty<Nat, {
        id : Nat;
        userId : Principal;
        transactionType : { #quiz; #subscription };
        itemId : Nat;
        amount : Nat;
        paymentMethod : { #qris; #virtualAccount };
        paymentStatus : { #pending; #paid; #failed; #cancelled };
        midtransOrderId : ?Text;
        midtransTransactionId : ?Text;
        paidAt : ?Int;
        createdAt : Int;
        updatedAt : Int;
      }>();
      users = Map.empty<Principal, {
        id : Principal;
        name : Text;
        email : Text;
        role : { #guest; #user; #admin };
        googleId : ?Text;
        avatarUrl : ?Text;
        createdAt : Int;
        updatedAt : Int;
      }>();
      state = { var nextId = 1 };
    }
  };
}
