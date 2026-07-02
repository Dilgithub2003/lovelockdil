import { VENDER_ADMIN_SANCTUARY_USERS_ALL } from "@/lib/constants/vender-admin-vendors";
import type {
  VenderAdminLedgerEntry,
  VenderAdminSanctuaryUser,
  VenderAdminUserDetail,
  VenderAdminUserTier,
  VenderAdminVaultStatus,
} from "@/lib/types/vender-admin-vendors";

const LEDGER_TEMPLATES: Omit<VenderAdminLedgerEntry, "id">[] = [
  {
    title: "Luxury Assets Acquisition",
    date: "2024-06-14",
    amount: 42_000,
    icon: "diamond",
  },
  {
    title: "Sanctuary Travel Escapade",
    date: "2024-06-11",
    amount: -8_450,
    icon: "travel",
  },
  {
    title: "Vault Transfer",
    date: "2024-06-08",
    amount: 125_000,
    icon: "vault",
  },
];

const TIER_BY_INDEX: VenderAdminUserTier[] = ["platinum", "gold", "silver"];

function resolveTier(user: VenderAdminSanctuaryUser, index: number): VenderAdminUserTier {
  if (user.role === "vendor") {
    return "platinum";
  }
  return TIER_BY_INDEX[index % TIER_BY_INDEX.length];
}

function resolveAssets(user: VenderAdminSanctuaryUser, index: number): number {
  const base = user.role === "vendor" ? 2_400_000 : 850_000;
  return base + index * 12_500;
}

function resolveVaultStatus(user: VenderAdminSanctuaryUser): VenderAdminVaultStatus {
  if (user.status === "inactive") {
    return "inactive";
  }
  if (user.status === "pending") {
    return "suspended";
  }
  return "active";
}

function buildLedger(userId: string): VenderAdminLedgerEntry[] {
  return LEDGER_TEMPLATES.map((entry, index) => ({
    ...entry,
    id: `${userId}-ledger-${index + 1}`,
  }));
}

export function getVenderAdminUserDetail(id: string): VenderAdminUserDetail | null {
  const index = VENDER_ADMIN_SANCTUARY_USERS_ALL.findIndex((user) => user.id === id);
  if (index === -1) {
    return null;
  }

  const user = VENDER_ADMIN_SANCTUARY_USERS_ALL[index];

  return {
    ...user,
    tier: resolveTier(user, index),
    totalAssets: resolveAssets(user, index),
    vaultStatus: resolveVaultStatus(user),
    ledger: buildLedger(user.id),
  };
}

export function formatVenderAdminAssets(amount: number) {
  if (amount >= 1_000_000) {
    return `$${(amount / 1_000_000).toFixed(1)}M`;
  }
  if (amount >= 1_000) {
    return `$${Math.round(amount / 1_000)}K`;
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatVenderAdminJoinedDate(isoDate: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "2-digit",
  })
    .format(new Date(isoDate))
    .replace(" ", " '");
}

export const VENDER_ADMIN_USER_TIER_LABELS = {
  platinum: "Platinum Tier Member",
  gold: "Gold Tier Member",
  silver: "Silver Tier Member",
} as const;

export const VENDER_ADMIN_VAULT_STATUS_OPTIONS: VenderAdminVaultStatus[] = [
  "active",
  "inactive",
  "suspended",
];
