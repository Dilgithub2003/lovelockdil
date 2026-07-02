"use client";

import { VenderAdminIconInput } from "@/components/vender-admin/ui/VenderAdminIconInput";
import { Select } from "@/components/ui/Select";
import {
  VENDER_ADMIN_PRODUCT_CATEGORY_FILTERS,
  VENDER_ADMIN_PRODUCT_PUBLISHED_FILTERS,
} from "@/lib/constants/vender-admin-products";
import type {
  VenderAdminProductCategoryFilter,
  VenderAdminProductPublishedFilter,
} from "@/lib/types/vender-admin-products";

type VenderAdminProductFiltersProps = {
  search: string;
  category: VenderAdminProductCategoryFilter;
  published: VenderAdminProductPublishedFilter;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: VenderAdminProductCategoryFilter) => void;
  onPublishedChange: (value: VenderAdminProductPublishedFilter) => void;
  onReset: () => void;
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

export function VenderAdminProductFilters({
  search,
  category,
  published,
  onSearchChange,
  onCategoryChange,
  onPublishedChange,
  onReset,
}: VenderAdminProductFiltersProps) {
  return (
    <div className="rounded-2xl bg-ll-card p-4 md:p-5">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(220px,1.2fr)_minmax(180px,1fr)_minmax(180px,1fr)_auto] xl:items-end">
        <div className="flex flex-col gap-2">
          <p className="text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
            Search by Product Name
          </p>
          <VenderAdminIconInput
            icon={<SearchIcon />}
            placeholder="Search products"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            aria-label="Search products by name"
          />
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
            Product Category
          </p>
          <div className="relative">
            <span className="pointer-events-none absolute top-1/2 left-4 z-10 -translate-y-1/2 text-zinc-400">
              <CategoryIcon />
            </span>
            <Select
              className="pl-11"
              value={category}
              onChange={(event) =>
                onCategoryChange(event.target.value as VenderAdminProductCategoryFilter)
              }
              aria-label="Filter by product category"
            >
              {VENDER_ADMIN_PRODUCT_CATEGORY_FILTERS.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
            Published At
          </p>
          <div className="relative">
            <span className="pointer-events-none absolute top-1/2 left-4 z-10 -translate-y-1/2 text-zinc-400">
              <CalendarIcon />
            </span>
            <Select
              className="pl-11"
              value={published}
              onChange={(event) =>
                onPublishedChange(event.target.value as VenderAdminProductPublishedFilter)
              }
              aria-label="Filter by published date"
            >
              {VENDER_ADMIN_PRODUCT_PUBLISHED_FILTERS.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </Select>
          </div>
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
