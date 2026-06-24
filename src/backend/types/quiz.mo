import Common "common";

module {
  // Kategori kuis (contoh: CPNS TIU, LPDP Bahasa Inggris)
  public type Category = {
    id : Nat;
    name : Text;        // Nama kategori
    slug : Text;        // Slug untuk URL
    description : Text; // Deskripsi kategori
    icon : ?Text;       // URL icon kategori (opsional)
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  // Kuis / Paket Soal
  public type Quiz = {
    id : Nat;
    categoryId : Nat;      // ID kategori (foreign key ke categories)
    title : Text;          // Judul kuis
    slug : Text;           // Slug untuk URL
    description : Text;    // Deskripsi kuis
    durationMinutes : Nat;   // Durasi pengerjaan dalam menit
    totalQuestions : Nat;  // Jumlah total soal
    price : Nat;           // Harga kuis (dalam satuan terkecil)
    isActive : Bool;       // Status aktif/tidak
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  // Soal / Pertanyaan
  public type Question = {
    id : Nat;
    questionText : Text;   // Teks pertanyaan
    explanation : Text;    // Pembahasan jawaban
    difficulty : Common.Difficulty; // Tingkat kesulitan
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  // Pilihan jawaban untuk setiap soal
  public type Option = {
    id : Nat;
    questionId : Nat;    // ID soal (foreign key ke questions)
    optionText : Text;     // Teks pilihan jawaban
    isCorrect : Bool;      // Apakah ini jawaban benar
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  // Junction table: menghubungkan kuis dengan soal (urutan soal dalam kuis)
  public type QuizQuestion = {
    id : Nat;
    quizId : Nat;          // ID kuis (foreign key ke quizzes)
    questionId : Nat;        // ID soal (foreign key ke questions)
    questionOrder : Nat;     // Urutan soal dalam kuis
  };

  // Paket langganan All-Access
  public type SubscriptionPlan = {
    id : Nat;
    name : Text;           // Nama paket (contoh: "Paket 30 Hari")
    slug : Text;           // Slug untuk URL
    description : Text;    // Deskripsi paket
    price : Nat;           // Harga paket
    durationDays : Nat;    // Durasi langganan dalam hari
    isActive : Bool;       // Status aktif/tidak
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  // Akses user terhadap kuis (single purchase atau subscription)
  public type UserQuizAccess = {
    id : Nat;
    userId : Common.UserId;  // ID user (foreign key ke users)
    quizId : Nat;            // ID kuis (foreign key ke quizzes)
    accessType : Common.AccessType; // Tipe akses: single atau subscription
    purchasedAt : Common.Timestamp; // Waktu pembelian
    expiresAt : ?Common.Timestamp;  // Waktu kedaluwarsa (null untuk akses selamanya)
    isCompleted : Bool;      // Apakah kuis sudah diselesaikan
    completedAt : ?Common.Timestamp; // Waktu penyelesaian
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  // Langganan aktif user
  public type UserSubscription = {
    id : Nat;
    userId : Common.UserId;       // ID user (foreign key ke users)
    subscriptionPlanId : Nat;       // ID paket langganan (foreign key ke subscription_plans)
    startedAt : Common.Timestamp;   // Waktu mulai langganan
    expiresAt : Common.Timestamp;   // Waktu kedaluwarsa langganan
    isActive : Bool;                // Status aktif/tidak
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  // Attempt / pengerjaan kuis oleh user
  public type QuizAttempt = {
    id : Nat;
    userId : Common.UserId;       // ID user (foreign key ke users)
    quizId : Nat;                 // ID kuis (foreign key ke quizzes)
    startedAt : Common.Timestamp; // Waktu mulai pengerjaan
    submittedAt : ?Common.Timestamp; // Waktu submit (null jika belum selesai)
    score : ?Nat;                 // Skor (null jika belum selesai)
    totalCorrect : ?Nat;          // Jumlah jawaban benar
    totalWrong : ?Nat;            // Jumlah jawaban salah
    status : Common.AttemptStatus; // Status: inProgress atau completed
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  // Jawaban user untuk setiap soal dalam attempt
  public type UserAnswer = {
    id : Nat;
    quizAttemptId : Nat;  // ID attempt (foreign key ke quiz_attempts)
    questionId : Nat;       // ID soal (foreign key ke questions)
    selectedOptionId : Nat; // ID pilihan yang dipilih
    isCorrect : Bool;       // Apakah jawaban benar
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  // Transaksi pembayaran
  public type Transaction = {
    id : Nat;
    userId : Common.UserId;       // ID user (foreign key ke users)
    transactionType : Common.TransactionType; // Tipe: quiz atau subscription
    itemId : Nat;                 // ID item yang dibeli (quiz_id atau subscription_plan_id)
    amount : Nat;                 // Jumlah pembayaran
    paymentMethod : Common.PaymentMethod;   // Metode pembayaran
    paymentStatus : Common.PaymentStatus;   // Status pembayaran
    midtransOrderId : ?Text;      // Order ID dari Midtrans
    midtransTransactionId : ?Text; // Transaction ID dari Midtrans
    paidAt : ?Common.Timestamp;   // Waktu pembayaran berhasil
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  // User / Pengguna
  public type User = {
    id : Common.UserId;     // Principal dari Internet Identity
    name : Text;            // Nama lengkap
    email : Text;           // Email
    role : Common.Role;       // Role: guest, user, admin
    googleId : ?Text;       // ID Google untuk Socialite (opsional)
    avatarUrl : ?Text;      // URL avatar (opsional)
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };
}
