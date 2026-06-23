export type TransactionCategory =
  | "fixed_expense"
  | "deposit"
  | "lifestyle"
  | "investment";

export type TransactionFilter = "all" | "income" | "savings";

export type VaultTransaction = {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  time: string;
  category: TransactionCategory;
  categoryLabel: string;
  vaultAccount: string;
  amount: number;
  filterType: TransactionFilter;
};
