export type SuperAdminCreateMemberFormData = {
  fullName: string;
  email: string;
  password: string;
  role: SuperAdminUserRole;
};

export type SuperAdminUserRole = "general_user" | "vendor";

export type SuperAdminUserRoleFilter = "all" | SuperAdminUserRole;

export type SuperAdminUserStatus = "active" | "inactive" | "pending";

export type SuperAdminVaultStatus = "active" | "inactive" | "suspended";

export type SuperAdminUserTier = "platinum" | "gold" | "silver";

export type SuperAdminLedgerIcon = "diamond" | "travel" | "vault";

export type SuperAdminLedgerEntry = {
  id: string;
  title: string;
  date: string;
  amount: number;
  icon: SuperAdminLedgerIcon;
};

export type SuperAdminUserDetail = SuperAdminSanctuaryUser & {
  tier: SuperAdminUserTier;
  totalAssets: number;
  vaultStatus: SuperAdminVaultStatus;
  ledger: SuperAdminLedgerEntry[];
};

export type SuperAdminSanctuaryUser = {
  id: string;
  name: string;
  email: string;
  initials: string;
  role: SuperAdminUserRole;
  status: SuperAdminUserStatus;
  registeredAt: string;
};
