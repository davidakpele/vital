const accounts = [
  {
    id: 1,
    bankName: "GTBank Plc",
    isPrimary: true,
    isMute: true,
    accountHolder: "Akinsola Jegede Enterprises",
    accountNumber: "0123456789",
    verified: true,
    settlementType: "NGN Settlement"
  },
  {
    id: 2,
    bankName: "Zenith Bank",
    isPrimary: false, 
    isMute: false,
    accountHolder: "Akinsola Jegede Enterprises",
    accountNumber: "2008912345",
    verified: true,
    settlementType: "NGN Settlement"
  },
  {
    id: 3,
    bankName: "Mercury (Evolve Bank & Trust)",
    isPrimary: false, 
    isMute: false,
    accountHolder: "Akinsola Jegede Inc.",
    accountNumber: "**** 8821",
    verified: true,
    settlementType: "International Wire",
    currency: "USD"
  }
];

module.exports = accounts;