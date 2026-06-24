export type SuperAdminLedgerProtocol = "deposit" | "withdrawal";

export type SuperAdminLedgerUserRole = "general_user" | "vendor" | "all";

export type SuperAdminLedgerView = "live" | "historical";

export type SuperAdminLedgerTransaction = {
  id: string;
  transactionCode: string;
  userName: string;
  userRole: "general_user" | "vendor";
  userRoleLabel: string;
  initials: string;
  amount: number;
  protocol: SuperAdminLedgerProtocol;
  timestamp: string;
};
