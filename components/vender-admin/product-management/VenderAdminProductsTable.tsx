"use client";

import Image from "next/image";
import Link from "next/link";
import { VENDER_ADMIN_PRODUCT_CATEGORY_LABELS } from "@/lib/constants/vender-admin-products";
import { venderAdminVendorProductRoute } from "@/lib/constants/vender-admin-routes";
import type { VenderAdminCatalogProduct } from "@/lib/types/vender-admin-products";

type VenderAdminProductsTableProps = {
  products: VenderAdminCatalogProduct[];
  totalCount: number;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
};

function formatPublishedDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${date}T12:00:00`));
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

function EyeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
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

export function VenderAdminProductsTable({
  products,
  totalCount,
  page,
  pageSize,
  onPageChange,
}: VenderAdminProductsTableProps) {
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
              <th className="px-6 py-4 font-medium">Product</th>
              <th className="px-4 py-4 font-medium">Category</th>
              <th className="px-4 py-4 font-medium">Vendor</th>
              <th className="px-4 py-4 font-medium">Published At</th>
              <th className="px-4 py-4 font-medium">Status</th>
              <th className="px-6 py-4 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {products.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-sm text-ll-text-muted">
                  No products match your filters.
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product.id} className="transition-colors hover:bg-white/[0.02]">
                  <td className="px-6 py-4">
                    <Link
                      href={venderAdminVendorProductRoute(product.vendorId, product.id)}
                      className="flex items-center gap-3"
                    >
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-ll-input">
                        <Image
                          src={product.image}
                          alt=""
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-white">{product.name}</p>
                        <p className="text-xs text-ll-label">{product.categoryLabel}</p>
                      </div>
                    </Link>
                  </td>
                  <td className="px-4 py-4">
                    <Link
                      href={venderAdminVendorProductRoute(product.vendorId, product.id)}
                      className="text-[10px] font-semibold tracking-widest text-ll-primary uppercase"
                    >
                      {VENDER_ADMIN_PRODUCT_CATEGORY_LABELS[product.category]}
                    </Link>
                  </td>
                  <td className="px-4 py-4">
                    <Link
                      href={venderAdminVendorProductRoute(product.vendorId, product.id)}
                      className="text-sm text-white"
                    >
                      {product.vendorName}
                    </Link>
                  </td>
                  <td className="px-4 py-4">
                    <Link
                      href={venderAdminVendorProductRoute(product.vendorId, product.id)}
                      className="text-sm text-ll-text-muted"
                    >
                      {formatPublishedDate(product.publishedAt)}
                    </Link>
                  </td>
                  <td className="px-4 py-4">
                    <Link href={venderAdminVendorProductRoute(product.vendorId, product.id)} className="inline-flex">
                      <span
                        className={`inline-flex rounded-full border px-3 py-1 text-[10px] font-semibold tracking-widest uppercase ${
                          product.status === "visible"
                            ? "border-ll-primary/40 text-ll-primary"
                            : "border-white/20 text-ll-text-muted"
                        }`}
                      >
                        {product.status === "visible" ? "PUBLISHED" : "HIDDEN"}
                      </span>
                    </Link>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link
                      href={venderAdminVendorProductRoute(product.vendorId, product.id)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full text-ll-nav-muted transition-colors hover:bg-white/5 hover:text-white"
                      aria-label={`View ${product.name}`}
                    >
                      <EyeIcon />
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-3 border-t border-white/10 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ll-text-muted">
          Showing {start} to {end} of {totalCount.toLocaleString()} products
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
                  <span className="px-1 text-xs text-ll-nav-muted">...</span>
                ) : null}
                <button
                  type="button"
                  onClick={() => onPageChange(pageNumber)}
                  className={`flex h-9 min-w-9 items-center justify-center rounded-full px-2 text-sm transition-colors ${
                    pageNumber === page
                      ? "bg-ll-primary font-semibold text-ll-bg"
                      : "text-ll-nav-muted hover:text-white"
                  }`}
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
