export type VenderAdminCreateMemberFormData = {
  fullName: string;
  email: string;
  password: string;
  role: VenderAdminUserRole;
};

export type VenderAdminUserRole = "general_user" | "vendor";

export type VenderAdminUserStatus = "active" | "inactive" | "pending";

export type VenderAdminVaultStatus = "active" | "inactive" | "suspended";

export type VenderAdminUserTier = "platinum" | "gold" | "silver";

export type VenderAdminLedgerIcon = "diamond" | "travel" | "vault";

export type VenderAdminLedgerEntry = {
  id: string;
  title: string;
  date: string;
  amount: number;
  icon: VenderAdminLedgerIcon;
};

export type VenderAdminUserDetail = VenderAdminSanctuaryUser & {
  tier: VenderAdminUserTier;
  totalAssets: number;
  vaultStatus: VenderAdminVaultStatus;
  ledger: VenderAdminLedgerEntry[];
};

export type VenderAdminSanctuaryUser = {
  id: string;
  name: string;
  email: string;
  initials: string;
  role: VenderAdminUserRole;
  status: VenderAdminUserStatus;
  registeredAt: string;
};
