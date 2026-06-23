"use client";

import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { FormCard } from "@/components/dashboard/FormCard";
import { ImageUpload } from "@/components/dashboard/ImageUpload";
import {
  EXPIRY_PERIODS,
  PRODUCT_CATEGORIES,
  PRODUCT_TYPE_LABELS,
} from "@/lib/constants/product";
import type { AddVoucherFormData } from "@/lib/types/product";

function ListIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <line x1="8" x2="21" y1="6" y2="6" />
      <line x1="8" x2="21" y1="12" y2="12" />
      <line x1="8" x2="21" y1="18" y2="18" />
      <line x1="3" x2="3.01" y1="6" y2="6" />
      <line x1="3" x2="3.01" y1="12" y2="12" />
      <line x1="3" x2="3.01" y1="18" y2="18" />
    </svg>
  );
}

function DollarIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect width="20" height="14" x="2" y="5" rx="2" />
      <path d="M12 9v6M9 12h6" strokeLinecap="round" />
    </svg>
  );
}

function RulesIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M9 11l3 3L22 4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ClassificationIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5M3 17l9 5 9-5" />
    </svg>
  );
}

function ImageIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <circle cx="9" cy="9" r="2" />
      <path d="m21 15-5-5L5 21" />
    </svg>
  );
}

type AddVoucherFormProps = {
  formData: AddVoucherFormData;
  readOnly?: boolean;
  hideActions?: boolean;
  submitLabel?: string;
  imageSrc?: string;
  onChange: (field: keyof AddVoucherFormData, value: string) => void;
};

export function AddVoucherForm({
  formData,
  readOnly = false,
  hideActions = false,
  submitLabel,
  imageSrc,
  onChange,
}: AddVoucherFormProps) {
  const labels = PRODUCT_TYPE_LABELS.voucher;
  const publishLabel = submitLabel ?? labels.publish;

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.4fr_1fr]">
      <div className="flex flex-col gap-6">
        <FormCard title={labels.identity} icon={<ListIcon />}>
          <div className="flex flex-col gap-6">
            <FormField label="Voucher Title" htmlFor="title">
              <Input
                id="title"
                name="title"
                placeholder="e.g., $100 Fine Dining Credit"
                required
                value={formData.title}
                onChange={(e) => onChange("title", e.target.value)}
                readOnly={readOnly}
              />
            </FormField>
            <FormField label="Description" htmlFor="description">
              <Textarea
                id="description"
                name="description"
                rows={5}
                placeholder="Describe the luxury and benefits of this voucher..."
                required
                value={formData.description}
                onChange={(e) => onChange("description", e.target.value)}
                readOnly={readOnly}
              />
            </FormField>
          </div>
        </FormCard>

        <FormCard title="Financial Logic" icon={<DollarIcon />}>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <FormField label="Face Value ($)" htmlFor="faceValue">
              <Input
                id="faceValue"
                name="faceValue"
                type="number"
                min="0"
                step="0.01"
                placeholder="100.00"
                required
                value={formData.faceValue}
                onChange={(e) => onChange("faceValue", e.target.value)}
                readOnly={readOnly}
              />
            </FormField>
            <FormField label="Purchase Price ($)" htmlFor="purchasePrice">
              <Input
                id="purchasePrice"
                name="purchasePrice"
                type="number"
                min="0"
                step="0.01"
                placeholder="85.00"
                required
                value={formData.purchasePrice}
                onChange={(e) => onChange("purchasePrice", e.target.value)}
                readOnly={readOnly}
              />
            </FormField>
          </div>
        </FormCard>

        <FormCard title="Redemption Rules" icon={<RulesIcon />}>
          <Textarea
            id="redemptionRules"
            name="redemptionRules"
            rows={5}
            placeholder="Step-by-step instructions for the holder..."
            required
            value={formData.redemptionRules}
            onChange={(e) => onChange("redemptionRules", e.target.value)}
            readOnly={readOnly}
          />
        </FormCard>
      </div>

      <div className="flex flex-col gap-6">
        <FormCard title="Classification" icon={<ClassificationIcon />}>
          <div className="flex flex-col gap-6">
            <FormField label="Domain / Category" htmlFor="category">
              <Select
                id="category"
                name="category"
                value={formData.category}
                onChange={(e) => onChange("category", e.target.value)}
                disabled={readOnly}
              >
                {PRODUCT_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </Select>
            </FormField>

            <div className="flex flex-col gap-2">
              <span className="text-xs font-medium tracking-wider text-ll-label uppercase">
                Expiry Period
              </span>
              <div className="grid grid-cols-2 gap-2">
                {EXPIRY_PERIODS.map((period) => {
                  const isActive = formData.expiryPeriod === period;
                  return (
                    <button
                      key={period}
                      type="button"
                      disabled={readOnly}
                      onClick={() => onChange("expiryPeriod", period)}
                      className={`rounded-xl px-3 py-3 text-sm font-medium transition-opacity hover:opacity-90 ${
                        isActive
                          ? "bg-ll-card-elevated text-white"
                          : "bg-ll-input text-ll-nav-muted"
                      } ${readOnly ? "cursor-default" : ""}`}
                    >
                      {period}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </FormCard>

        <FormCard title="Visual Identity" icon={<ImageIcon />}>
          <ImageUpload readOnly={readOnly} imageSrc={imageSrc} />
        </FormCard>

        {!hideActions ? (
          <section className="rounded-2xl bg-ll-card p-6 md:p-8">
            <Button type="submit" fullWidth className="normal-case tracking-normal">
              {publishLabel}
            </Button>
            <div className="mt-4 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
              <button
                type="button"
                className="text-xs font-medium tracking-widest text-ll-text-muted uppercase transition-opacity hover:opacity-80"
              >
                Save as Draft
              </button>
              <button
                type="button"
                className="text-xs font-medium tracking-widest text-ll-text-muted uppercase transition-opacity hover:opacity-80"
              >
                Live Preview
              </button>
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
