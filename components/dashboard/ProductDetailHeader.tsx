"use client";

import Link from "next/link";
import { SELLER_ROUTES } from "@/lib/constants/seller-routes";

type ProductDetailHeaderProps = {
  title: string;
  categoryLabel: string;
  isEditing: boolean;
  onToggleEdit: () => void;
};

function EditIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M12 20h9" strokeLinecap="round" />
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BackIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ProductDetailHeader({
  title,
  categoryLabel,
  isEditing,
  onToggleEdit,
}: ProductDetailHeaderProps) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-4">
        <Link
          href={SELLER_ROUTES.home}
          className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ll-card text-ll-nav-muted transition-colors hover:text-white"
          aria-label="Back to dashboard"
        >
          <BackIcon />
        </Link>
        <div>
          <p className="text-xs font-medium tracking-widest text-ll-primary uppercase">
            {categoryLabel}
          </p>
          <h1 className="mt-1 text-2xl font-semibold text-white md:text-3xl">
            {title}
          </h1>
          <p className="mt-1 text-sm text-ll-text-muted">
            {isEditing ? "Edit product details below" : "Product details"}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onToggleEdit}
        className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90 ${
          isEditing
            ? "bg-ll-card-elevated text-white"
            : "bg-ll-primary text-ll-bg"
        }`}
      >
        <EditIcon />
        {isEditing ? "Cancel Edit" : "Edit Product"}
      </button>
    </div>
  );
}
