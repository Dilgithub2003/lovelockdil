"use client";

import type { InclusionItem } from "@/lib/types/product";
import { FormCard } from "@/components/dashboard/FormCard";

function CheckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M9 11l3 3L22 4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

type InclusionsListProps = {
  items: InclusionItem[];
  onToggle: (id: string) => void;
  readOnly?: boolean;
};

export function InclusionsList({ items, onToggle, readOnly = false }: InclusionsListProps) {
  return (
    <FormCard title="Inclusions" icon={<CheckIcon />}>
      <ul className="flex flex-col gap-4">
        {items.map((item) => (
          <li key={item.id}>
            <label className={`flex items-center gap-3 ${readOnly ? "cursor-default" : "cursor-pointer"}`}>
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  item.checked
                    ? "border-ll-primary bg-ll-primary text-ll-bg"
                    : "border-ll-nav-muted bg-transparent"
                }`}
              >
                {item.checked ? (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden>
                    <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : null}
              </span>
              <input
                type="checkbox"
                className="sr-only"
                checked={item.checked}
                disabled={readOnly}
                onChange={() => onToggle(item.id)}
              />
              <span className="text-sm text-white">{item.label}</span>
            </label>
          </li>
        ))}
      </ul>
      {!readOnly ? (
        <button
          type="button"
          className="mt-5 text-sm font-medium text-ll-primary transition-opacity hover:opacity-80"
        >
          + Add Custom Inclusion
        </button>
      ) : null}
    </FormCard>
  );
}
