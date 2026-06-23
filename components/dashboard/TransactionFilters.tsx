"use client";

import { IconInput } from "@/components/ui/IconInput";
import { Select } from "@/components/ui/Select";
import {
  TRANSACTION_CATEGORY_FILTERS,
  TRANSACTION_DATE_RANGES,
  TRANSACTION_FILTERS,
  VAULT_ACCOUNT_FILTERS,
} from "@/lib/constants/transactions";
import type { TransactionFilter } from "@/lib/types/transactions";

export type TransactionCategoryFilter =
  (typeof TRANSACTION_CATEGORY_FILTERS)[number]["id"];

export type TransactionDateRange =
  (typeof TRANSACTION_DATE_RANGES)[number]["id"];

export type VaultAccountFilter =
  (typeof VAULT_ACCOUNT_FILTERS)[number]["id"];

type TransactionFiltersProps = {
  search: string;
  type: TransactionFilter;
  category: TransactionCategoryFilter;
  vaultAccount: VaultAccountFilter;
  dateRange: TransactionDateRange;
  onSearchChange: (value: string) => void;
  onTypeChange: (value: TransactionFilter) => void;
  onCategoryChange: (value: TransactionCategoryFilter) => void;
  onVaultAccountChange: (value: VaultAccountFilter) => void;
  onDateRangeChange: (value: TransactionDateRange) => void;
};

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" strokeLinecap="round" />
    </svg>
  );
}

function TypeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" strokeLinecap="round" />
    </svg>
  );
}

function CategoryIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect width="7" height="7" x="3" y="3" rx="1" />
      <rect width="7" height="7" x="14" y="3" rx="1" />
      <rect width="7" height="7" x="14" y="14" rx="1" />
      <rect width="7" height="7" x="3" y="14" rx="1" />
    </svg>
  );
}

function VaultIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M12 8v8M8 12h8" strokeLinecap="round" />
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

export function TransactionFilters({
  search,
  type,
  category,
  vaultAccount,
  dateRange,
  onSearchChange,
  onTypeChange,
  onCategoryChange,
  onVaultAccountChange,
  onDateRangeChange,
}: TransactionFiltersProps) {
  return (
    <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
      <div className="min-w-0 flex-1">
        <IconInput
          icon={<SearchIcon />}
          placeholder="Search by recipient, sender, or category..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search transactions"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:flex xl:shrink-0 xl:items-center">
        <div className="relative min-w-[150px]">
          <span className="pointer-events-none absolute top-1/2 left-4 z-10 -translate-y-1/2 text-zinc-400">
            <TypeIcon />
          </span>
          <Select
            className="pl-11"
            value={type}
            onChange={(e) => onTypeChange(e.target.value as TransactionFilter)}
            aria-label="Filter by type"
          >
            {TRANSACTION_FILTERS.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </Select>
        </div>

        <div className="relative min-w-[170px]">
          <span className="pointer-events-none absolute top-1/2 left-4 z-10 -translate-y-1/2 text-zinc-400">
            <CategoryIcon />
          </span>
          <Select
            className="pl-11"
            value={category}
            onChange={(e) =>
              onCategoryChange(e.target.value as TransactionCategoryFilter)
            }
            aria-label="Filter by category"
          >
            {TRANSACTION_CATEGORY_FILTERS.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </Select>
        </div>

        <div className="relative min-w-[180px]">
          <span className="pointer-events-none absolute top-1/2 left-4 z-10 -translate-y-1/2 text-zinc-400">
            <VaultIcon />
          </span>
          <Select
            className="pl-11"
            value={vaultAccount}
            onChange={(e) =>
              onVaultAccountChange(e.target.value as VaultAccountFilter)
            }
            aria-label="Filter by vault account"
          >
            {VAULT_ACCOUNT_FILTERS.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </Select>
        </div>

        <div className="relative min-w-[160px]">
          <span className="pointer-events-none absolute top-1/2 left-4 z-10 -translate-y-1/2 text-zinc-400">
            <CalendarIcon />
          </span>
          <Select
            className="pl-11"
            value={dateRange}
            onChange={(e) =>
              onDateRangeChange(e.target.value as TransactionDateRange)
            }
            aria-label="Filter by date range"
          >
            {TRANSACTION_DATE_RANGES.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </Select>
        </div>

        <button
          type="button"
          className="flex h-[50px] w-full items-center justify-center rounded-xl border border-white/10 bg-ll-input text-ll-nav-muted transition-colors hover:text-white sm:w-[50px]"
          aria-label="More filters"
        >
          <FilterIcon />
        </button>
      </div>
    </div>
  );
}
