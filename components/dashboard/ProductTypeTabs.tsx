"use client";

import type { ProductType } from "@/lib/types/product";
import { PRODUCT_TYPES } from "@/lib/constants/product";

type ProductTypeTabsProps = {
  activeType: ProductType;
  onChange: (type: ProductType) => void;
};

export function ProductTypeTabs({ activeType, onChange }: ProductTypeTabsProps) {
  return (
    <div className="mb-8 flex justify-center">
      <div className="inline-flex rounded-full bg-ll-card p-1">
        {PRODUCT_TYPES.map((type) => {
          const isActive = activeType === type.id;
          return (
            <button
              key={type.id}
              type="button"
              onClick={() => onChange(type.id)}
              className={`rounded-full px-6 py-2.5 text-sm font-medium transition-opacity hover:opacity-90 ${
                isActive
                  ? "bg-ll-primary text-ll-bg"
                  : "text-ll-nav-muted"
              }`}
            >
              {type.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
