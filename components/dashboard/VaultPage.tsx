"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  TransactionFilters,
  type TransactionCategoryFilter,
  type TransactionDateRange,
  type VaultAccountFilter,
} from "@/components/dashboard/TransactionFilters";
import { TransactionsTable } from "@/components/dashboard/TransactionsTable";
import { VaultSummaryCards } from "@/components/dashboard/VaultSummaryCards";
import {
  TRANSACTIONS_PAGE_SIZE,
  VAULT_TRANSACTIONS,
} from "@/lib/constants/transactions";
import type { TransactionFilter } from "@/lib/types/transactions";
import { SELLER_ROUTES } from "@/lib/constants/seller-routes";

function WithdrawIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="m18 15-6-6-6 6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 19V5" strokeLinecap="round" />
    </svg>
  );
}

function isWithinDateRange(date: string, range: TransactionDateRange) {
  if (range === "all_time") return true;

  const transactionDate = new Date(`${date}T12:00:00`);
  const reference = new Date("2024-05-14T12:00:00");
  const days = range === "last_7_days" ? 7 : range === "last_30_days" ? 30 : 90;
  const cutoff = new Date(reference);
  cutoff.setDate(cutoff.getDate() - days);

  return transactionDate >= cutoff && transactionDate <= reference;
}

export function VaultPage() {
  const [search, setSearch] = useState("");
  const [type, setType] = useState<TransactionFilter>("all");
  const [category, setCategory] = useState<TransactionCategoryFilter>("all");
  const [vaultAccount, setVaultAccount] = useState<VaultAccountFilter>("all");
  const [dateRange, setDateRange] = useState<TransactionDateRange>("last_30_days");
  const [page, setPage] = useState(1);

  const filteredTransactions = useMemo(() => {
    const query = search.trim().toLowerCase();

    return VAULT_TRANSACTIONS.filter((transaction) => {
      const matchesSearch =
        !query ||
        transaction.title.toLowerCase().includes(query) ||
        transaction.subtitle.toLowerCase().includes(query) ||
        transaction.categoryLabel.toLowerCase().includes(query) ||
        transaction.vaultAccount.toLowerCase().includes(query);

      const matchesType =
        type === "all" ||
        (type === "income" && transaction.amount > 0) ||
        (type === "savings" && transaction.filterType === "savings");

      const matchesCategory =
        category === "all" || transaction.category === category;

      const matchesVaultAccount =
        vaultAccount === "all" || transaction.vaultAccount === vaultAccount;

      const matchesDate = isWithinDateRange(transaction.date, dateRange);

      return (
        matchesSearch &&
        matchesType &&
        matchesCategory &&
        matchesVaultAccount &&
        matchesDate
      );
    });
  }, [search, type, category, vaultAccount, dateRange]);

  const paginatedTransactions = useMemo(() => {
    const start = (page - 1) * TRANSACTIONS_PAGE_SIZE;
    return filteredTransactions.slice(start, start + TRANSACTIONS_PAGE_SIZE);
  }, [filteredTransactions, page]);

  function resetPage() {
    setPage(1);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium tracking-widest text-ll-primary uppercase">
            Secure Asset Overview
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-white md:text-4xl">The Vault</h1>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold tracking-wide text-white uppercase transition-opacity hover:opacity-90"
          >
            Export CSV
          </button>
          <Link
            href={SELLER_ROUTES.withdraw}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-ll-primary bg-ll-primary px-5 py-2.5 text-sm font-semibold tracking-wide text-ll-bg uppercase transition-opacity hover:opacity-90"
          >
            <WithdrawIcon />
            Withdraw Funds
          </Link>
        </div>
      </div>

      <TransactionFilters
        search={search}
        type={type}
        category={category}
        vaultAccount={vaultAccount}
        dateRange={dateRange}
        onSearchChange={(value) => {
          setSearch(value);
          resetPage();
        }}
        onTypeChange={(value) => {
          setType(value);
          resetPage();
        }}
        onCategoryChange={(value) => {
          setCategory(value);
          resetPage();
        }}
        onVaultAccountChange={(value) => {
          setVaultAccount(value);
          resetPage();
        }}
        onDateRangeChange={(value) => {
          setDateRange(value);
          resetPage();
        }}
      />

      <TransactionsTable
        transactions={paginatedTransactions}
        totalCount={filteredTransactions.length}
        page={page}
        pageSize={TRANSACTIONS_PAGE_SIZE}
        onPageChange={setPage}
      />

      <VaultSummaryCards />
    </div>
  );
}
