"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { VenderAdminIconInput } from "@/components/vender-admin/ui/VenderAdminIconInput";
import {
  VENDER_ADMIN_VENDOR_PRODUCT_TABS,
  VENDER_ADMIN_VENDOR_PRODUCTS_PAGE_SIZE,
} from "@/lib/constants/vender-admin-vendor-products";
import { venderAdminVendorProductRoute } from "@/lib/constants/vender-admin-routes";
import type {
  VenderAdminVendorProduct,
  VenderAdminVendorProductCategory,
} from "@/lib/types/vender-admin-vendor-products";

type VenderAdminVendorProductsPanelProps = {
  vendorId: string;
  productsByCategory: Record<VenderAdminVendorProductCategory, VenderAdminVendorProduct[]>;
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
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" strokeLinecap="round" strokeLinejoin="round" />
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

function EyeOffIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
      <line x1="2" x2="22" y1="2" y2="22" />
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

function formatCreatedDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${date}T12:00:00`));
}

function getPageNumbers(current: number, total: number) {
  if (total <= 5) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  const pages = new Set<number>([1, total, current, current - 1, current + 1]);
  return [...pages].filter((page) => page >= 1 && page <= total).sort((a, b) => a - b);
}

export function VenderAdminVendorProductsPanel({
  vendorId,
  productsByCategory,
}: VenderAdminVendorProductsPanelProps) {
  const [activeTab, setActiveTab] = useState<VenderAdminVendorProductCategory>("gift");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [hiddenIds, setHiddenIds] = useState<Set<string>>(new Set());

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return productsByCategory[activeTab].filter((product) => {
      if (!query) return true;
      return (
        product.name.toLowerCase().includes(query) ||
        product.categoryLabel.toLowerCase().includes(query)
      );
    });
  }, [activeTab, productsByCategory, search]);

  const paginatedProducts = useMemo(() => {
    const start = (page - 1) * VENDER_ADMIN_VENDOR_PRODUCTS_PAGE_SIZE;
    return filteredProducts.slice(start, start + VENDER_ADMIN_VENDOR_PRODUCTS_PAGE_SIZE);
  }, [filteredProducts, page]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / VENDER_ADMIN_VENDOR_PRODUCTS_PAGE_SIZE));
  const start = filteredProducts.length === 0 ? 0 : (page - 1) * VENDER_ADMIN_VENDOR_PRODUCTS_PAGE_SIZE + 1;
  const end = Math.min(page * VENDER_ADMIN_VENDOR_PRODUCTS_PAGE_SIZE, filteredProducts.length);
  const pageNumbers = getPageNumbers(page, totalPages);

  function handleTabChange(tab: VenderAdminVendorProductCategory) {
    setActiveTab(tab);
    setPage(1);
    setSearch("");
  }

  function toggleVisibility(productId: string) {
    setHiddenIds((current) => {
      const next = new Set(current);
      if (next.has(productId)) next.delete(productId);
      else next.add(productId);
      return next;
    });
  }

  function getDisplayStatus(product: VenderAdminVendorProduct) {
    const toggled = hiddenIds.has(product.id);
    if (toggled) return product.status === "visible" ? "hidden" : "visible";
    return product.status;
  }

  return (
    <section className="rounded-2xl border border-white/10 bg-ll-card">
      <div className="border-b border-white/10 px-6 pt-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-6">
            {VENDER_ADMIN_VENDOR_PRODUCT_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabChange(tab.id)}
                className={`border-b-2 pb-3 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? "border-ll-primary text-white"
                    : "border-transparent text-ll-text-muted hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="mb-4 flex items-center gap-3 lg:mb-0">
            <div className="min-w-[220px] flex-1">
              <VenderAdminIconInput
                icon={<SearchIcon />}
                placeholder="Search items..."
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                aria-label="Search vendor products"
              />
            </div>
            <button
              type="button"
              className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-xl border border-white/10 bg-ll-input text-ll-nav-muted transition-colors hover:text-white"
              aria-label="Filter products"
            >
              <FilterIcon />
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left">
          <thead>
            <tr className="border-b border-white/10 text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
              <th className="px-6 py-4 font-medium">Item Details</th>
              <th className="px-4 py-4 font-medium">Status</th>
              <th className="px-4 py-4 font-medium">Date Created</th>
              <th className="px-6 py-4 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {paginatedProducts.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-12 text-center text-sm text-ll-text-muted">
                  No products match your search.
                </td>
              </tr>
            ) : (
              paginatedProducts.map((product) => {
                const displayStatus = getDisplayStatus(product);
                const productHref = venderAdminVendorProductRoute(vendorId, product.id);

                return (
                  <tr key={product.id} className="transition-colors hover:bg-white/[0.02]">
                    <td className="px-6 py-4">
                      <Link href={productHref} className="flex items-center gap-3">
                        <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-ll-card-elevated">
                          <Image src={product.image} alt="" fill className="object-cover" sizes="44px" />
                        </div>
                        <div>
                          <p className="font-medium text-white">{product.name}</p>
                          <p className="text-xs text-ll-text-muted">{product.categoryLabel}</p>
                        </div>
                      </Link>
                    </td>
                    <td className="px-4 py-4">
                      <Link href={productHref} className="inline-flex items-center gap-2 text-sm capitalize">
                        <span className={`h-1.5 w-1.5 rounded-full ${displayStatus === "visible" ? "bg-ll-primary" : "bg-ll-nav-muted"}`} />
                        <span className="text-white">{displayStatus}</span>
                      </Link>
                    </td>
                    <td className="px-4 py-4">
                      <Link href={productHref} className="text-sm text-ll-text-muted">
                        {formatCreatedDate(product.createdAt)}
                      </Link>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={productHref}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full text-ll-nav-muted transition-colors hover:bg-white/5 hover:text-white"
                          aria-label={`View ${product.name}`}
                        >
                          <EyeIcon />
                        </Link>
                        {/* <button
                          type="button"
                          onClick={() => toggleVisibility(product.id)}
                          className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors ${displayStatus === "hidden" ? "bg-ll-primary/15 text-ll-primary" : "text-ll-nav-muted hover:bg-white/5 hover:text-white"}`}
                          aria-label={`Toggle visibility for ${product.name}`}
                        >
                          <EyeOffIcon />
                        </button> */}
                        <button type="button" className="inline-flex h-9 w-9 items-center justify-center rounded-full text-ll-nav-muted transition-colors hover:bg-white/5 hover:text-white" aria-label={`Delete ${product.name}`}>
                          <TrashIcon />
                        </button>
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
        <p className="text-xs text-ll-text-muted">Showing {start}-{end} of {filteredProducts.length} items</p>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setPage(page - 1)} disabled={page <= 1} className="rounded-full border border-white/10 px-3 py-1.5 text-xs font-medium text-ll-nav-muted transition-colors hover:text-white disabled:cursor-not-allowed disabled:opacity-40">Previous</button>
          {pageNumbers.map((pageNumber, index) => {
            const previous = pageNumbers[index - 1];
            const showEllipsis = previous !== undefined && pageNumber - previous > 1;
            return (
              <span key={pageNumber} className="flex items-center gap-2">
                {showEllipsis ? <span className="px-1 text-xs text-ll-nav-muted">…</span> : null}
                <button type="button" onClick={() => setPage(pageNumber)} className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium transition-colors ${page === pageNumber ? "bg-ll-primary text-ll-bg" : "border border-white/10 text-ll-nav-muted hover:text-white"}`}>{pageNumber}</button>
              </span>
            );
          })}
          <button type="button" onClick={() => setPage(page + 1)} disabled={page >= totalPages} className="rounded-full border border-white/10 px-3 py-1.5 text-xs font-medium text-ll-nav-muted transition-colors hover:text-white disabled:cursor-not-allowed disabled:opacity-40">Next</button>
        </div>
      </div>
    </section>
  );
}
