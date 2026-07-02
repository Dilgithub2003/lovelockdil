"use client";

import Link from "next/link";
import { useState } from "react";
import { VENDER_ADMIN_ROUTES } from "@/lib/constants/vender-admin-routes";
import type { VenderAdminVendorAccount } from "@/lib/types/vender-admin-vendor-products";

type VenderAdminVendorAccountHeaderProps = {
  vendor: VenderAdminVendorAccount;
};

function StorefrontIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M12 7v5M9 10h6" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

function EditIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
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

function TrashIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  );
}

function formatJoinedDate(isoDate: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(isoDate));
}

export function VenderAdminVendorAccountHeader({ vendor }: VenderAdminVendorAccountHeaderProps) {
  const [isVisible, setIsVisible] = useState(vendor.isVisible);

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_280px]">
      <article className="rounded-2xl border border-white/10 bg-ll-card p-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-ll-primary/15 text-ll-primary">
            <StorefrontIcon />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-2xl font-semibold text-white">{vendor.storefrontName}</h2>
              <span className="inline-flex rounded-full border border-ll-primary/40 px-3 py-1 text-[10px] font-semibold tracking-widest text-ll-primary uppercase">
                {vendor.accountStatus}
              </span>
            </div>

            <div className="mt-4 flex flex-col gap-2 text-sm text-ll-text-muted sm:flex-row sm:flex-wrap sm:gap-5">
              <span className="inline-flex items-center gap-2">
                <MailIcon />
                {vendor.email}
              </span>
              <span className="inline-flex items-center gap-2">
                <CalendarIcon />
                Joined {formatJoinedDate(vendor.joinedAt)}
              </span>
            </div>
          </div>
        </div>
      </article>

      <aside className="flex flex-col gap-3">
        <Link
          href={VENDER_ADMIN_ROUTES.vendors}
          className="flex items-center justify-between rounded-2xl border border-white/10 bg-ll-card px-4 py-4 text-sm font-medium text-white transition-colors hover:bg-white/[0.03]"
        >
          <span className="inline-flex items-center gap-3">
            <EditIcon />
            Update Info
          </span>
          <ChevronRightIcon />
        </Link>

        <div className="rounded-2xl border border-white/10 bg-ll-card p-4">
          <p className="text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
            Status
          </p>
          <div className="mt-3 flex items-center justify-between gap-4">
            <p className="text-sm text-white">
              {isVisible ? "Currently Visible" : "Currently Hidden"}
            </p>
            <button
              type="button"
              role="switch"
              aria-checked={isVisible}
              onClick={() => setIsVisible((current) => !current)}
              className={`relative h-7 w-12 rounded-full transition-colors ${
                isVisible ? "bg-ll-primary" : "bg-ll-input"
              }`}
            >
              <span
                className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-transform ${
                  isVisible ? "left-6" : "left-1"
                }`}
              />
            </button>
          </div>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 rounded-2xl border border-red-500/40 px-4 py-4 text-sm font-medium text-red-300 transition-colors hover:bg-red-500/10"
        >
          <TrashIcon />
          Delete Vendor
        </button>
      </aside>
    </div>
  );
}
