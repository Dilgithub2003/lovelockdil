"use client";

import { Select } from "@/components/ui/Select";
import { SuperAdminIconInput } from "@/components/super-admin/ui/SuperAdminIconInput";
import {
  SUPER_ADMIN_LEDGER_PERIOD_LABEL,
  SUPER_ADMIN_LEDGER_ROLE_FILTERS,
  SUPER_ADMIN_LEDGER_VAULT_USERS,
} from "@/lib/constants/super-admin-transactions";
import type { SuperAdminLedgerUserRole } from "@/lib/types/super-admin-transactions";

type TransactionLedgerFiltersProps = {
  transactionId: string;
  vaultUser: string;
  accountRole: SuperAdminLedgerUserRole;
  onTransactionIdChange: (value: string) => void;
  onVaultUserChange: (value: string) => void;
  onAccountRoleChange: (value: SuperAdminLedgerUserRole) => void;
};

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" strokeLinecap="round" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round" />
    </svg>
  );
}

function FilterIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ExportIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="17 8 12 3 7 8" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="12" x2="12" y1="3" y2="15" strokeLinecap="round" />
    </svg>
  );
}

export function TransactionLedgerFilters({
  transactionId,
  vaultUser,
  accountRole,
  onTransactionIdChange,
  onVaultUserChange,
  onAccountRoleChange,
}: TransactionLedgerFiltersProps) {
  return (
    <div className="rounded-2xl bg-ll-card p-4 md:p-5">
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(180px,1fr)_minmax(160px,1fr)_minmax(180px,1fr)_minmax(150px,1fr)_auto] xl:items-end">
        <div className="flex flex-col gap-2">
          <p className="text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
            Transaction ID
          </p>
          <SuperAdminIconInput
            icon={<SearchIcon />}
            placeholder="#TX-00000"
            value={transactionId}
            onChange={(event) => onTransactionIdChange(event.target.value)}
            aria-label="Search by transaction ID"
          />
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
            Vault User
          </p>
          <div className="relative">
            <span className="pointer-events-none absolute top-1/2 left-4 z-10 -translate-y-1/2 text-zinc-400">
              <UserIcon />
            </span>
            <Select
              className="pl-11"
              value={vaultUser}
              onChange={(event) => onVaultUserChange(event.target.value)}
              aria-label="Filter by vault user"
            >
              {SUPER_ADMIN_LEDGER_VAULT_USERS.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.label}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
            Period Selection
          </p>
          <div className="relative">
            <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-zinc-400">
              <CalendarIcon />
            </span>
            <div className="flex h-[50px] items-center rounded-xl bg-ll-input pl-11 pr-4 text-sm text-white">
              {SUPER_ADMIN_LEDGER_PERIOD_LABEL}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
            Account Role
          </p>
          <div className="relative">
            <span className="pointer-events-none absolute top-1/2 left-4 z-10 -translate-y-1/2 text-zinc-400">
              <FilterIcon />
            </span>
            <Select
              className="pl-11"
              value={accountRole}
              onChange={(event) =>
                onAccountRoleChange(event.target.value as SuperAdminLedgerUserRole)
              }
              aria-label="Filter by account role"
            >
              {SUPER_ADMIN_LEDGER_ROLE_FILTERS.map((role) => (
                <option key={role.id} value={role.id}>
                  {role.label}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <button
          type="button"
          className="flex h-[50px] w-full items-center justify-center rounded-xl border border-white/10 bg-ll-input text-ll-nav-muted transition-colors hover:text-white xl:w-[50px]"
          aria-label="Export transactions"
        >
          <ExportIcon />
        </button>
      </div>
    </div>
  );
}
