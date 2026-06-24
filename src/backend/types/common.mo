module {
  // UserId: ID unik untuk setiap pengguna (Principal dari Internet Identity)
  public type UserId = Principal;

  // Timestamp: waktu dalam nanosecond (Int dari Time.now())
  public type Timestamp = Int;

  // Role pengguna: Guest, User, atau Admin
  public type Role = {
    #guest;
    #user;
    #admin;
  };

  // Status pembayaran transaksi
  public type PaymentStatus = {
    #pending;
    #paid;
    #failed;
    #cancelled;
  };

  // Metode pembayaran
  public type PaymentMethod = {
    #qris;
    #virtualAccount;
  };

  // Tipe transaksi: pembelian kuis satuan atau langganan
  public type TransactionType = {
    #quiz;
    #subscription;
  };

  // Status kuis attempt
  public type AttemptStatus = {
    #inProgress;
    #completed;
  };

  // Tingkat kesulitan soal
  public type Difficulty = {
    #easy;
    #medium;
    #hard;
  };

  // Tipe akses: satuan atau langganan
  public type AccessType = {
    #single;
    #subscription;
  };
}
