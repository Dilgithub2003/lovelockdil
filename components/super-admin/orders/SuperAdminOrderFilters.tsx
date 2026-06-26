"use client";

import { IconInput } from "@/components/ui/IconInput";
import { Select } from "@/components/ui/Select";
import {
  SUPER_ADMIN_ORDER_DATE_RANGES,
  SUPER_ADMIN_ORDER_PRODUCT_TYPE_FILTERS,
  SUPER_ADMIN_ORDER_STATE_FILTERS,
} from "@/lib/constants/super-admin-orders";
import type {
  SuperAdminOrderDateRange,
  SuperAdminOrderProductTypeFilter,
  SuperAdminOrderStateFilter,
} from "@/lib/types/super-admin-orders";

type SuperAdminOrderFiltersProps = {
  search: string;
  productType: SuperAdminOrderProductTypeFilter;
  dateRange: SuperAdminOrderDateRange;
  state: SuperAdminOrderStateFilter;
  onSearchChange: (value: string) => void;
  onProductTypeChange: (value: SuperAdminOrderProductTypeFilter) => void;
  onDateRangeChange: (value: SuperAdminOrderDateRange) => void;
  onStateChange: (value: SuperAdminOrderStateFilter) => void;
};

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" strokeLinecap="round" />
    </svg>
  );
}

function CategoryIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <path d="M3.3 7 12 12l8.7-5" />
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

function StateIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" strokeLinecap="round" strokeLinejoin="round" />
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

export function SuperAdminOrderFilters({
  search,
  productType,
  dateRange,
  state,
  onSearchChange,
  onProductTypeChange,
  onDateRangeChange,
  onStateChange,
}: SuperAdminOrderFiltersProps) {
  return (
    <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
      <div className="min-w-0 flex-1">
        <IconInput
          icon={<SearchIcon />}
          placeholder="Search by customer, SKU, or order ID..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search orders"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:flex xl:shrink-0 xl:items-center">
        <div className="relative min-w-[180px]">
          <span className="pointer-events-none absolute top-1/2 left-4 z-10 -translate-y-1/2 text-zinc-400">
            <CategoryIcon />
          </span>
          <Select
            className="pl-11"
            value={productType}
            onChange={(e) =>
              onProductTypeChange(e.target.value as SuperAdminOrderProductTypeFilter)
            }
            aria-label="Filter by product type"
          >
            {SUPER_ADMIN_ORDER_PRODUCT_TYPE_FILTERS.map((option) => (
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
            onChange={(e) => onDateRangeChange(e.target.value as SuperAdminOrderDateRange)}
            aria-label="Filter by date range"
          >
            {SUPER_ADMIN_ORDER_DATE_RANGES.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </Select>
        </div>

        <div className="relative min-w-[150px]">
          <span className="pointer-events-none absolute top-1/2 left-4 z-10 -translate-y-1/2 text-zinc-400">
            <StateIcon />
          </span>
          <Select
            className="pl-11"
            value={state}
            onChange={(e) => onStateChange(e.target.value as SuperAdminOrderStateFilter)}
            aria-label="Filter by state"
          >
            {SUPER_ADMIN_ORDER_STATE_FILTERS.map((option) => (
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
