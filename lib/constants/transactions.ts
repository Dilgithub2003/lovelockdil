import type { VaultTransaction } from "@/lib/types/transactions";

export const VAULT_BALANCE = {
  combined: 42850.24,
  monthlyGrowth: 2450,
  monthlyGrowthPercent: 12.5,
  securityStatus: "Active",
  securityNote: "Biometric & Multi-sig enabled",
  milestone: {
    label: "Italian Riviera",
    current: 8500,
    target: 12000,
    percent: 71,
  },
};

export const VAULT_TRANSACTIONS: VaultTransaction[] = [
  {
    id: "txn-1",
    title: "Mortgage Payment",
    subtitle: "Automated Sanctuary Fund",
    date: "2024-05-14",
    time: "10:45 AM",
    category: "fixed_expense",
    categoryLabel: "FIXED EXPENSE",
    vaultAccount: "Shared Reserve",
    amount: -3200,
    filterType: "all",
  },
  {
    id: "txn-2",
    title: "Monthly Contribution",
    subtitle: "Joint Growth Allocation",
    date: "2024-05-12",
    time: "09:15 AM",
    category: "deposit",
    categoryLabel: "DEPOSIT",
    vaultAccount: "Growth Fund",
    amount: 1500,
    filterType: "income",
  },
  {
    id: "txn-3",
    title: "Auberge du Soleil",
    subtitle: "Anniversary Dinner Experience",
    date: "2024-05-10",
    time: "08:30 PM",
    category: "lifestyle",
    categoryLabel: "LIFESTYLE",
    vaultAccount: "Joy Fund",
    amount: -450.8,
    filterType: "all",
  },
  {
    id: "txn-4",
    title: "Dividend Payout",
    subtitle: "Quarterly Growth Distribution",
    date: "2024-05-08",
    time: "02:00 PM",
    category: "investment",
    categoryLabel: "INVESTMENT",
    vaultAccount: "Growth Fund",
    amount: 325.44,
    filterType: "savings",
  },
  {
    id: "txn-5",
    title: "Sanctuary Gift Sale",
    subtitle: "Midnight Velvet Hamper Revenue",
    date: "2024-05-06",
    time: "11:22 AM",
    category: "deposit",
    categoryLabel: "DEPOSIT",
    vaultAccount: "Shared Reserve",
    amount: 1240,
    filterType: "income",
  },
  {
    id: "txn-6",
    title: "Riviera Savings Transfer",
    subtitle: "Milestone Allocation",
    date: "2024-05-04",
    time: "04:10 PM",
    category: "deposit",
    categoryLabel: "DEPOSIT",
    vaultAccount: "Growth Fund",
    amount: 800,
    filterType: "savings",
  },
  {
    id: "txn-7",
    title: "Vendor Platform Fee",
    subtitle: "Love Lock Seller Subscription",
    date: "2024-05-01",
    time: "12:00 AM",
    category: "fixed_expense",
    categoryLabel: "FIXED EXPENSE",
    vaultAccount: "Shared Reserve",
    amount: -99,
    filterType: "all",
  },
  {
    id: "txn-8",
    title: "Experience Booking",
    subtitle: "Private Toast Experience Payout",
    date: "2024-04-28",
    time: "03:45 PM",
    category: "investment",
    categoryLabel: "INVESTMENT",
    vaultAccount: "Joy Fund",
    amount: 450,
    filterType: "income",
  },
];

export const TRANSACTION_FILTERS = [
  { id: "all" as const, label: "All Types" },
  { id: "income" as const, label: "Income" },
  { id: "savings" as const, label: "Savings" },
];

export const TRANSACTION_CATEGORY_FILTERS = [
  { id: "all", label: "All Categories" },
  { id: "fixed_expense", label: "Fixed Expense" },
  { id: "deposit", label: "Deposit" },
  { id: "lifestyle", label: "Lifestyle" },
  { id: "investment", label: "Investment" },
] as const;

export const VAULT_ACCOUNT_FILTERS = [
  { id: "all", label: "All Vault Accounts" },
  { id: "Shared Reserve", label: "Shared Reserve" },
  { id: "Growth Fund", label: "Growth Fund" },
  { id: "Joy Fund", label: "Joy Fund" },
] as const;

export const TRANSACTION_DATE_RANGES = [
  { id: "last_7_days", label: "Last 7 Days" },
  { id: "last_30_days", label: "Last 30 Days" },
  { id: "last_90_days", label: "Last 90 Days" },
  { id: "all_time", label: "All Time" },
] as const;

export const TRANSACTIONS_PAGE_SIZE = 4;
