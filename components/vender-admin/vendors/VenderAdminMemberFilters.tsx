"use client";

import { VenderAdminIconInput } from "@/components/vender-admin/ui/VenderAdminIconInput";
import { VENDER_ADMIN_DEFAULT_REGISTRATION_WINDOW } from "@/lib/constants/vender-admin-vendors";

type VenderAdminMemberFiltersProps = {
  search: string;
  onSearchChange: (value: string) => void;
  onReset: () => void;
  searchAriaLabel?: string;
};

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" strokeLinecap="round" />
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

function ResetIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 3v5h-5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 16H3v5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function VenderAdminMemberFilters({
  search,
  onSearchChange,
  onReset,
  searchAriaLabel = "Search members",
}: VenderAdminMemberFiltersProps) {
  return (
    <div className="rounded-2xl bg-ll-card p-4 md:p-5">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(220px,1.2fr)_minmax(180px,1fr)_auto] xl:items-end">
        <div className="flex flex-col gap-2">
          <p className="text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
            Registration Window
          </p>
          <div className="relative">
            <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-zinc-400">
              <CalendarIcon />
            </span>
            <div className="flex h-[50px] items-center rounded-xl bg-ll-input pl-11 pr-4 text-sm text-white">
              {VENDER_ADMIN_DEFAULT_REGISTRATION_WINDOW.label}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase sm:invisible">
            Search
          </p>
          <VenderAdminIconInput
            icon={<SearchIcon />}
            placeholder="Search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            aria-label={searchAriaLabel}
          />
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex h-[50px] items-center justify-center gap-2 rounded-xl px-4 text-xs font-semibold tracking-widest text-ll-text-muted uppercase transition-colors hover:text-white"
        >
          <ResetIcon />
          Reset View
        </button>
      </div>
    </div>
  );
}
