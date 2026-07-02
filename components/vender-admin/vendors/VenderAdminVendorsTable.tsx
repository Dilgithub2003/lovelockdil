"use client";

import Link from "next/link";
import {
  venderAdminVendorProductsRoute,
  venderAdminVendorRoute,
} from "@/lib/constants/vender-admin-routes";
import { VENDER_ADMIN_USER_ROLE_LABELS } from "@/lib/constants/vender-admin-vendors";
import type { VenderAdminSanctuaryUser } from "@/lib/types/vender-admin-vendors";

type VenderAdminVendorsTableProps = {
  vendors: VenderAdminSanctuaryUser[];
  totalCount: number;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
};

function formatRegistrationDate(isoDate: string) {
  const date = new Date(isoDate);
  const datePart = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
  const timePart = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
    hour12: false,
  }).format(date);

  return { datePart, timePart: `${timePart} GMT` };
}

function ChevronLeftIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="m9 18 6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function getPageNumbers(current: number, total: number) {
  if (total <= 5) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  const pages = new Set<number>([1, total, current, current - 1, current + 1]);
  return [...pages]
    .filter((page) => page >= 1 && page <= total)
    .sort((a, b) => a - b);
}

export function VenderAdminVendorsTable({
  vendors,
  totalCount,
  page,
  pageSize,
  onPageChange,
}: VenderAdminVendorsTableProps) {
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const start = totalCount === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalCount);
  const pageNumbers = getPageNumbers(page, totalPages);

  return (
    <section className="overflow-hidden rounded-2xl bg-ll-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[980px] text-left">
          <thead>
            <tr className="border-b border-white/10 text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
              <th className="px-6 py-4 font-medium">Principal Identity</th>
              <th className="px-4 py-4 font-medium">Role</th>
              <th className="px-4 py-4 font-medium">Status</th>
              <th className="px-4 py-4 font-medium">Registration Date</th>
              <th className="px-6 py-4 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {vendors.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-sm text-ll-text-muted">
                  No sanctuary vendors match your filters.
                </td>
              </tr>
            ) : (
              vendors.map((vendor) => {
                const { datePart, timePart } = formatRegistrationDate(vendor.registeredAt);

                return (
                  <tr key={vendor.id} className="transition-colors hover:bg-white/[0.02]">
                    <td className="px-6 py-4">
                      <Link
                        href={venderAdminVendorRoute(vendor.id)}
                        className="flex items-center gap-3"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ll-card-elevated text-xs font-semibold text-ll-primary">
                          {vendor.initials}
                        </div>
                        <div>
                          <p className="font-medium text-white">{vendor.name}</p>
                          <p className="text-xs text-ll-text-muted">{vendor.email}</p>
                        </div>
                      </Link>
                    </td>
                    <td className="px-4 py-4">
                      <Link href={venderAdminVendorRoute(vendor.id)} className="inline-flex">
                        <span className="inline-flex rounded-full border border-ll-primary/30 bg-ll-revenue px-3 py-1 text-[10px] font-semibold tracking-widest text-ll-primary uppercase">
                          {VENDER_ADMIN_USER_ROLE_LABELS[vendor.role]}
                        </span>
                      </Link>
                    </td>
                    <td className="px-4 py-4">
                      <Link
                        href={venderAdminVendorRoute(vendor.id)}
                        className="inline-flex items-center gap-2 text-sm text-white capitalize"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-ll-primary" />
                        {vendor.status}
                      </Link>
                    </td>
                    <td className="px-4 py-4">
                      <Link href={venderAdminVendorRoute(vendor.id)} className="block">
                        <p className="text-sm text-white">{datePart}</p>
                        <p className="mt-0.5 text-xs text-ll-text-muted">{timePart}</p>
                      </Link>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={venderAdminVendorProductsRoute(vendor.id)}
                          className="inline-flex items-center justify-center rounded-full border border-ll-primary/40 px-4 py-2 text-xs font-semibold tracking-wide text-ll-primary uppercase transition-colors hover:bg-ll-primary/10"
                        >
                          Manage Products
                        </Link>
                        <Link
                          href={venderAdminVendorRoute(vendor.id)}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full text-ll-nav-muted transition-colors hover:bg-white/5 hover:text-white"
                          aria-label={`View ${vendor.name}`}
                        >
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                            <circle cx="12" cy="5" r="1.5" />
                            <circle cx="12" cy="12" r="1.5" />
                            <circle cx="12" cy="19" r="1.5" />
                          </svg>
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-3 border-t border-white/10 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ll-text-muted">
          Showing {start}-{end} of {totalCount} sanctuary vendors
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onPageChange(page - 1)}
            disabled={page <= 1}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-ll-nav-muted transition-colors hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Previous page"
          >
            <ChevronLeftIcon />
          </button>

          {pageNumbers.map((pageNumber, index) => {
            const previous = pageNumbers[index - 1];
            const showEllipsis = previous !== undefined && pageNumber - previous > 1;

            return (
              <span key={pageNumber} className="flex items-center gap-2">
                {showEllipsis ? (
                  <span className="px-1 text-xs text-ll-nav-muted">…</span>
                ) : null}
                <button
                  type="button"
                  onClick={() => onPageChange(pageNumber)}
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-medium transition-colors ${
                    page === pageNumber
                      ? "bg-ll-primary text-ll-bg"
                      : "border border-white/10 text-ll-nav-muted hover:text-white"
                  }`}
                  aria-label={`Page ${pageNumber}`}
                  aria-current={page === pageNumber ? "page" : undefined}
                >
                  {pageNumber}
                </button>
              </span>
            );
          })}

          <button
            type="button"
            onClick={() => onPageChange(page + 1)}
            disabled={page >= totalPages}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-ll-nav-muted transition-colors hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Next page"
          >
            <ChevronRightIcon />
          </button>
        </div>
      </div>
    </section>
  );
}
