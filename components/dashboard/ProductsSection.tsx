"use client";

import { useState } from "react";
import { DASHBOARD_PRODUCTS, PRODUCT_FILTERS } from "@/lib/constants/dashboard";
import type { ProductCategory } from "@/lib/types/dashboard";
import { ProductCard } from "@/components/dashboard/ProductCard";

export function ProductsSection() {
  const [activeFilter, setActiveFilter] = useState<ProductCategory>("gift");

  const filteredProducts = DASHBOARD_PRODUCTS.filter(
    (product) => product.category === activeFilter,
  );

  return (
    <section>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-white">Your Products</h2>
          <p className="mt-1 text-sm text-ll-text-muted">
            Manage and curate your sanctuary offerings.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {PRODUCT_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-opacity hover:opacity-90 ${
                  isActive
                    ? "bg-ll-primary text-ll-bg"
                    : "bg-ll-card text-ll-nav-muted"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
