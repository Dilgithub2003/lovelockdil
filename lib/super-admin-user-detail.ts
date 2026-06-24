import { SUPER_ADMIN_SANCTUARY_USERS_ALL } from "@/lib/constants/super-admin-users";
import type {
  SuperAdminLedgerEntry,
  SuperAdminSanctuaryUser,
  SuperAdminUserDetail,
  SuperAdminUserTier,
  SuperAdminVaultStatus,
} from "@/lib/types/super-admin-users";

const LEDGER_TEMPLATES: Omit<SuperAdminLedgerEntry, "id">[] = [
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

const TIER_BY_INDEX: SuperAdminUserTier[] = ["platinum", "gold", "silver"];

function resolveTier(user: SuperAdminSanctuaryUser, index: number): SuperAdminUserTier {
  if (user.role === "vendor") {
    return "platinum";
  }
  return TIER_BY_INDEX[index % TIER_BY_INDEX.length];
}

function resolveAssets(user: SuperAdminSanctuaryUser, index: number): number {
  const base = user.role === "vendor" ? 2_400_000 : 850_000;
  return base + index * 12_500;
}

function resolveVaultStatus(user: SuperAdminSanctuaryUser): SuperAdminVaultStatus {
  if (user.status === "inactive") {
    return "inactive";
  }
  if (user.status === "pending") {
    return "suspended";
  }
  return "active";
}

function buildLedger(userId: string): SuperAdminLedgerEntry[] {
  return LEDGER_TEMPLATES.map((entry, index) => ({
    ...entry,
    id: `${userId}-ledger-${index + 1}`,
  }));
}

export function getSuperAdminUserDetail(id: string): SuperAdminUserDetail | null {
  const index = SUPER_ADMIN_SANCTUARY_USERS_ALL.findIndex((user) => user.id === id);
  if (index === -1) {
    return null;
  }

  const user = SUPER_ADMIN_SANCTUARY_USERS_ALL[index];

  return {
    ...user,
    tier: resolveTier(user, index),
    totalAssets: resolveAssets(user, index),
    vaultStatus: resolveVaultStatus(user),
    ledger: buildLedger(user.id),
  };
}

export function formatSuperAdminAssets(amount: number) {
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

export function formatSuperAdminJoinedDate(isoDate: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "2-digit",
  })
    .format(new Date(isoDate))
    .replace(" ", " '");
}

export const SUPER_ADMIN_USER_TIER_LABELS = {
  platinum: "Platinum Tier Member",
  gold: "Gold Tier Member",
  silver: "Silver Tier Member",
} as const;

export const SUPER_ADMIN_VAULT_STATUS_OPTIONS: SuperAdminVaultStatus[] = [
  "active",
  "inactive",
  "suspended",
];
