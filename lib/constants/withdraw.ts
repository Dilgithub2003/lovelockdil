import type { DestinationAccount } from "@/lib/types/withdraw";
import { VAULT_BALANCE } from "@/lib/constants/transactions";

export const AVAILABLE_BALANCE = VAULT_BALANCE.combined;

export const WITHDRAW_PRESETS = [
  { id: "25" as const, label: "25%" },
  { id: "50" as const, label: "50%" },
  { id: "all" as const, label: "All Funds" },
];

export const DESTINATION_ACCOUNTS: DestinationAccount[] = [
  {
    id: "primary-savings",
    name: "Primary Savings",
    institution: "Wells Fargo",
    lastFour: "8829",
    icon: "savings",
  },
  {
    id: "joint-checking",
    name: "Joint Checking",
    institution: "Chase Bank",
    lastFour: "4102",
    icon: "bank",
  },
  {
    id: "emergency-fund",
    name: "Emergency Fund",
    institution: "Ally Financial",
    lastFour: "1190",
    icon: "card",
  },
];
