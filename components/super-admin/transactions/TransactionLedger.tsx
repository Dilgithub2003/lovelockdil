"use client";

import { useMemo, useState } from "react";
import { TransactionLedgerFilters } from "@/components/super-admin/transactions/TransactionLedgerFilters";
import { TransactionLedgerTable } from "@/components/super-admin/transactions/TransactionLedgerTable";
import {
  SUPER_ADMIN_LEDGER_PAGE_SIZE,
  SUPER_ADMIN_LEDGER_TRANSACTIONS,
  SUPER_ADMIN_LEDGER_VAULT_USERS,
} from "@/lib/constants/super-admin-transactions";
import type {
  SuperAdminLedgerUserRole,
  SuperAdminLedgerView,
} from "@/lib/types/super-admin-transactions";

function slugifyName(name: string) {
  return name.toLowerCase().replace(/\s+/g, "-");
}

export function TransactionLedger() {
  const [view, setView] = useState<SuperAdminLedgerView>("live");
  const [transactionId, setTransactionId] = useState("");
  const [vaultUser, setVaultUser] = useState("all");
  const [accountRole, setAccountRole] = useState<SuperAdminLedgerUserRole>("all");
  const [page, setPage] = useState(1);

  const filteredTransactions = useMemo(() => {
    const query = transactionId.trim().toLowerCase();

    return SUPER_ADMIN_LEDGER_TRANSACTIONS.filter((transaction) => {
      const matchesId =
        !query || transaction.transactionCode.toLowerCase().includes(query);
      const matchesRole =
        accountRole === "all" || transaction.userRole === accountRole;
      const matchesVaultUser =
        vaultUser === "all" ||
        slugifyName(transaction.userName) === vaultUser ||
        SUPER_ADMIN_LEDGER_VAULT_USERS.some(
          (user) => user.id === vaultUser && user.label === transaction.userName,
        );

      return matchesId && matchesRole && matchesVaultUser;
    });
  }, [transactionId, vaultUser, accountRole]);

  const paginatedTransactions = useMemo(() => {
    const start = (page - 1) * SUPER_ADMIN_LEDGER_PAGE_SIZE;
    return filteredTransactions.slice(start, start + SUPER_ADMIN_LEDGER_PAGE_SIZE);
  }, [filteredTransactions, page]);

  const totalCount = filteredTransactions.length;

  function handleTransactionIdChange(value: string) {
    setTransactionId(value);
    setPage(1);
  }

  function handleVaultUserChange(value: string) {
    setVaultUser(value);
    setPage(1);
  }

  function handleAccountRoleChange(value: SuperAdminLedgerUserRole) {
    setAccountRole(value);
    setPage(1);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <nav className="text-[10px] font-medium tracking-[0.2em] text-ll-primary uppercase">
            Admin <span className="text-ll-nav-muted">›</span> Ledger
          </nav>
          <h1 className="mt-3 text-3xl font-semibold text-white md:text-4xl">
            Transaction Ledger
          </h1>
        </div>

        <div className="inline-flex rounded-xl bg-ll-card-elevated p-1">
          {(["live", "historical"] as const).map((option) => {
            const active = view === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setView(option)}
                className={`rounded-lg px-5 py-2 text-sm font-medium capitalize transition-colors ${
                  active
                    ? "bg-ll-primary text-ll-bg"
                    : "text-ll-text-muted hover:text-white"
                }`}
              >
                {option === "live" ? "Live Feed" : "Historical"}
              </button>
            );
          })}
        </div>
      </div>

      <TransactionLedgerFilters
        transactionId={transactionId}
        vaultUser={vaultUser}
        accountRole={accountRole}
        onTransactionIdChange={handleTransactionIdChange}
        onVaultUserChange={handleVaultUserChange}
        onAccountRoleChange={handleAccountRoleChange}
      />

      <TransactionLedgerTable
        transactions={paginatedTransactions}
        totalCount={totalCount}
        page={page}
        pageSize={SUPER_ADMIN_LEDGER_PAGE_SIZE}
        onPageChange={setPage}
      />
    </div>
  );
}
