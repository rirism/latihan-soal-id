import Map "mo:core/Map";
import Principal "mo:core/Principal";
import MixinViews "mo:caffeineai-data-viewer/MixinViews";
import _Common "types/common";
import QuizTypes "types/quiz";
import QuizMixin "mixins/quiz-api";

actor {
  // Stable state declarations (no initializers — values come from migration chain)
  let categories : Map.Map<Nat, QuizTypes.Category>;
  let quizzes : Map.Map<Nat, QuizTypes.Quiz>;
  let questions : Map.Map<Nat, QuizTypes.Question>;
  let options : Map.Map<Nat, QuizTypes.Option>;
  let quizQuestions : Map.Map<Nat, QuizTypes.QuizQuestion>;
  let subscriptionPlans : Map.Map<Nat, QuizTypes.SubscriptionPlan>;
  let userQuizAccess : Map.Map<Nat, QuizTypes.UserQuizAccess>;
  let userSubscriptions : Map.Map<Nat, QuizTypes.UserSubscription>;
  let quizAttempts : Map.Map<Nat, QuizTypes.QuizAttempt>;
  let userAnswers : Map.Map<Nat, QuizTypes.UserAnswer>;
  let transactions : Map.Map<Nat, QuizTypes.Transaction>;
  let users : Map.Map<Principal, QuizTypes.User>;
  let state : { var nextId : Nat };

  // Include data viewer mixin
  include MixinViews();

  // Include quiz domain mixin
  include QuizMixin(
    categories,
    quizzes,
    questions,
    options,
    quizQuestions,
    subscriptionPlans,
    userQuizAccess,
    userSubscriptions,
    quizAttempts,
    userAnswers,
    transactions,
    users,
    state
  );
}
