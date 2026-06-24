import type {
  SuperAdminLedgerTransaction,
  SuperAdminLedgerUserRole,
} from "@/lib/types/super-admin-transactions";

export const SUPER_ADMIN_LEDGER_PAGE_SIZE = 4;
export const SUPER_ADMIN_LEDGER_TOTAL = 1248;

export const SUPER_ADMIN_LEDGER_PERIOD_LABEL = "Jan 01 - Jan 31";

export const SUPER_ADMIN_LEDGER_VAULT_USERS = [
  { id: "all", label: "All Users" },
  { id: "elena-rodriguez", label: "Elena Rodriguez" },
  { id: "velvet-boutique", label: "Velvet Boutique" },
  { id: "marcus-thorne", label: "Marcus Thorne" },
  { id: "sarah-jenkins", label: "Sarah Jenkins" },
] as const;

export const SUPER_ADMIN_LEDGER_ROLE_FILTERS: {
  id: SuperAdminLedgerUserRole;
  label: string;
}[] = [
  { id: "all", label: "All Roles" },
  { id: "general_user", label: "General User" },
  { id: "vendor", label: "Vendor" },
];

const LEDGER_SEEDS: Omit<SuperAdminLedgerTransaction, "id">[] = [
  {
    transactionCode: "#TX-90210",
    userName: "Elena Rodriguez",
    userRole: "general_user",
    userRoleLabel: "General User",
    initials: "ER",
    amount: 12_450,
    protocol: "deposit",
    timestamp: "2023-10-24T14:22:00Z",
  },
  {
    transactionCode: "#TX-88341",
    userName: "Velvet Boutique",
    userRole: "vendor",
    userRoleLabel: "Vendor",
    initials: "VB",
    amount: -4_200,
    protocol: "withdrawal",
    timestamp: "2023-10-23T11:05:00Z",
  },
  {
    transactionCode: "#TX-77129",
    userName: "Marcus Thorne",
    userRole: "general_user",
    userRoleLabel: "General User",
    initials: "MT",
    amount: 8_900,
    protocol: "deposit",
    timestamp: "2023-10-22T16:40:00Z",
  },
  {
    transactionCode: "#TX-65402",
    userName: "Sarah Jenkins",
    userRole: "general_user",
    userRoleLabel: "General User",
    initials: "SJ",
    amount: -1_120,
    protocol: "withdrawal",
    timestamp: "2023-10-22T09:18:00Z",
  },
];

function expandLedgerTransactions(): SuperAdminLedgerTransaction[] {
  const transactions: SuperAdminLedgerTransaction[] = [];

  for (let index = 0; index < SUPER_ADMIN_LEDGER_TOTAL; index += 1) {
    const seed = LEDGER_SEEDS[index % LEDGER_SEEDS.length];
    const codeNumber = 90_210 - index;

    transactions.push({
      ...seed,
      id: `ledger-${index + 1}`,
      transactionCode: `#TX-${codeNumber}`,
      timestamp: new Date(
        Date.parse(seed.timestamp) - index * 3_600_000,
      ).toISOString(),
    });
  }

  return transactions;
}

export const SUPER_ADMIN_LEDGER_TRANSACTIONS = expandLedgerTransactions();
