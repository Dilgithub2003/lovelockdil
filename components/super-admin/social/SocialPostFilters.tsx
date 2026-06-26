"use client";

import { IconInput } from "@/components/ui/IconInput";
import { Select } from "@/components/ui/Select";
import { SUPER_ADMIN_POST_STATUS_FILTERS } from "@/lib/constants/super-admin-posts";
import type {
  SuperAdminPostDateRange,
  SuperAdminPostStatusFilter,
} from "@/lib/types/super-admin-posts";

type SocialPostFiltersProps = {
  search: string;
  dateRange: SuperAdminPostDateRange;
  status: SuperAdminPostStatusFilter;
  onSearchChange: (value: string) => void;
  onDateRangeChange: (value: SuperAdminPostDateRange) => void;
  onStatusChange: (value: SuperAdminPostStatusFilter) => void;
};

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" strokeLinecap="round" />
    </svg>
  );
}

function FilterIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SocialPostFilters({
  search,
  dateRange,
  status,
  onSearchChange,
  onDateRangeChange,
  onStatusChange,
}: SocialPostFiltersProps) {
  return (
    <section className="rounded-2xl bg-ll-card p-4 md:p-5">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
        <div className="grid flex-1 grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          <div>
            <p className="mb-2 text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
              Search by User
            </p>
            <IconInput
              icon={<SearchIcon />}
              placeholder="Enter username or ID..."
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search posts by user"
            />
          </div>

          <div>
            <p className="mb-2 text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
              Date Range
            </p>
            <div className="inline-flex rounded-xl bg-ll-card-elevated p-1">
              {(["last_7_days", "custom"] as const).map((option) => {
                const active = dateRange === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => onDateRangeChange(option)}
                    className={`rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? "bg-ll-primary text-ll-bg"
                        : "text-ll-text-muted hover:text-white"
                    }`}
                  >
                    {option === "last_7_days" ? "Last 7 Days" : "Custom"}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="mb-2 text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
              Filter by Status
            </p>
            <Select
              value={status}
              onChange={(e) => onStatusChange(e.target.value as SuperAdminPostStatusFilter)}
              aria-label="Filter by post status"
            >
              {SUPER_ADMIN_POST_STATUS_FILTERS.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <button
          type="button"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-ll-primary px-5 py-2.5 text-sm font-semibold tracking-wide text-ll-primary uppercase transition-opacity hover:opacity-90"
        >
          <FilterIcon />
          Apply Advanced Filters
        </button>
      </div>
    </section>
  );
}
