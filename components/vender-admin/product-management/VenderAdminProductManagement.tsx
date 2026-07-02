"use client";

import { useMemo, useState } from "react";
import { VenderAdminProductFilters } from "@/components/vender-admin/product-management/VenderAdminProductFilters";
import { VenderAdminProductsTable } from "@/components/vender-admin/product-management/VenderAdminProductsTable";
import {
  isWithinPublishedWindow,
  VENDER_ADMIN_CATALOG_PRODUCTS,
  VENDER_ADMIN_PRODUCTS_PAGE_SIZE,
} from "@/lib/constants/vender-admin-products";
import type {
  VenderAdminProductCategoryFilter,
  VenderAdminProductPublishedFilter,
} from "@/lib/types/vender-admin-products";

export function VenderAdminProductManagement() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<VenderAdminProductCategoryFilter>("all");
  const [published, setPublished] = useState<VenderAdminProductPublishedFilter>("all");
  const [page, setPage] = useState(1);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return VENDER_ADMIN_CATALOG_PRODUCTS.filter((product) => {
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.vendorName.toLowerCase().includes(query) ||
        product.categoryLabel.toLowerCase().includes(query);

      const matchesCategory = category === "all" || product.category === category;

      const matchesPublished = isWithinPublishedWindow(product.publishedAt, published);

      return matchesSearch && matchesCategory && matchesPublished;
    });
  }, [search, category, published]);

  const paginatedProducts = useMemo(() => {
    const start = (page - 1) * VENDER_ADMIN_PRODUCTS_PAGE_SIZE;
    return filteredProducts.slice(start, start + VENDER_ADMIN_PRODUCTS_PAGE_SIZE);
  }, [filteredProducts, page]);

  const totalCount = filteredProducts.length;

  function handleSearchChange(value: string) {
    setSearch(value);
    setPage(1);
  }

  function handleCategoryChange(value: VenderAdminProductCategoryFilter) {
    setCategory(value);
    setPage(1);
  }

  function handlePublishedChange(value: VenderAdminProductPublishedFilter) {
    setPublished(value);
    setPage(1);
  }

  function handleReset() {
    setSearch("");
    setCategory("all");
    setPublished("all");
    setPage(1);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-semibold text-white md:text-4xl">Product Management</h1>
        <p className="mt-3 text-sm leading-relaxed text-ll-text-muted md:text-base">
          Browse and moderate sanctuary marketplace listings across all vendor
          storefronts by category, name, and publish date.
        </p>
      </div>

      <VenderAdminProductFilters
        search={search}
        category={category}
        published={published}
        onSearchChange={handleSearchChange}
        onCategoryChange={handleCategoryChange}
        onPublishedChange={handlePublishedChange}
        onReset={handleReset}
      />

      <VenderAdminProductsTable
        products={paginatedProducts}
        totalCount={totalCount}
        page={page}
        pageSize={VENDER_ADMIN_PRODUCTS_PAGE_SIZE}
        onPageChange={setPage}
      />
    </div>
  );
}
