"use client";

import { Select } from "@/components/ui/Select";
import { SuperAdminButton } from "@/components/super-admin/ui/SuperAdminButton";
import { SuperAdminFormField } from "@/components/super-admin/ui/SuperAdminFormField";
import { SuperAdminInput } from "@/components/super-admin/ui/SuperAdminInput";
import { SuperAdminProductFormCard } from "@/components/super-admin/products/SuperAdminProductFormCard";
import { SuperAdminProductImageUpload } from "@/components/super-admin/products/SuperAdminProductImageUpload";
import { SuperAdminProductTextarea } from "@/components/super-admin/products/SuperAdminProductTextarea";
import {
  SUPER_ADMIN_EXPIRY_PERIODS,
  SUPER_ADMIN_PRODUCT_CATEGORIES,
  SUPER_ADMIN_PRODUCT_TYPE_LABELS,
} from "@/lib/constants/super-admin-product";
import type { SuperAdminVoucherFormData } from "@/lib/types/super-admin-product";

type SuperAdminVoucherFormProps = {
  formData: SuperAdminVoucherFormData;
  readOnly?: boolean;
  hideActions?: boolean;
  imageSrc?: string;
  onChange: (field: keyof SuperAdminVoucherFormData, value: string) => void;
};

function ListIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><line x1="8" x2="21" y1="6" y2="6" /><line x1="8" x2="21" y1="12" y2="12" /><line x1="8" x2="21" y1="18" y2="18" /></svg>;
}

function DollarIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><rect width="20" height="14" x="2" y="5" rx="2" /><path d="M12 9v6M9 12h6" strokeLinecap="round" /></svg>;
}

function RulesIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M9 11l3 3L22 4" strokeLinecap="round" strokeLinejoin="round" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function ClassificationIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 17l9 5 9-5" /></svg>;
}

function ImageIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><rect width="18" height="18" x="3" y="3" rx="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-5-5L5 21" /></svg>;
}

export function SuperAdminVoucherForm({
  formData,
  readOnly = false,
  hideActions = false,
  imageSrc,
  onChange,
}: SuperAdminVoucherFormProps) {
  const labels = SUPER_ADMIN_PRODUCT_TYPE_LABELS.voucher;

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.4fr_1fr]">
      <div className="flex flex-col gap-6">
        <SuperAdminProductFormCard title={labels.identity} icon={<ListIcon />}>
          <div className="flex flex-col gap-6">
            <SuperAdminFormField label="Voucher Title" htmlFor="sa-voucher-title">
              <SuperAdminInput id="sa-voucher-title" value={formData.title} onChange={(e) => onChange("title", e.target.value)} readOnly={readOnly} required />
            </SuperAdminFormField>
            <SuperAdminFormField label="Description" htmlFor="sa-voucher-description">
              <SuperAdminProductTextarea id="sa-voucher-description" rows={5} value={formData.description} onChange={(e) => onChange("description", e.target.value)} readOnly={readOnly} required />
            </SuperAdminFormField>
          </div>
        </SuperAdminProductFormCard>
        <SuperAdminProductFormCard title="Financial Logic" icon={<DollarIcon />}>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <SuperAdminFormField label="Face Value ($)" htmlFor="sa-face-value">
              <SuperAdminInput id="sa-face-value" type="number" min="0" step="0.01" value={formData.faceValue} onChange={(e) => onChange("faceValue", e.target.value)} readOnly={readOnly} required />
            </SuperAdminFormField>
            <SuperAdminFormField label="Purchase Price ($)" htmlFor="sa-purchase-price">
              <SuperAdminInput id="sa-purchase-price" type="number" min="0" step="0.01" value={formData.purchasePrice} onChange={(e) => onChange("purchasePrice", e.target.value)} readOnly={readOnly} required />
            </SuperAdminFormField>
          </div>
        </SuperAdminProductFormCard>
        <SuperAdminProductFormCard title="Redemption Rules" icon={<RulesIcon />}>
          <SuperAdminProductTextarea id="sa-redemption-rules" rows={5} value={formData.redemptionRules} onChange={(e) => onChange("redemptionRules", e.target.value)} readOnly={readOnly} required />
        </SuperAdminProductFormCard>
      </div>
      <div className="flex flex-col gap-6">
        <SuperAdminProductFormCard title="Classification" icon={<ClassificationIcon />}>
          <div className="flex flex-col gap-6">
            <SuperAdminFormField label="Domain / Category" htmlFor="sa-voucher-category">
              <Select id="sa-voucher-category" value={formData.category} onChange={(e) => onChange("category", e.target.value)} disabled={readOnly}>
                {SUPER_ADMIN_PRODUCT_CATEGORIES.map((category) => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </Select>
            </SuperAdminFormField>
            <div className="flex flex-col gap-2">
              <span className="text-xs font-medium tracking-wider text-ll-label uppercase">Expiry Period</span>
              <div className="grid grid-cols-2 gap-2">
                {SUPER_ADMIN_EXPIRY_PERIODS.map((period) => (
                  <button key={period} type="button" disabled={readOnly} onClick={() => onChange("expiryPeriod", period)} className={`rounded-xl px-3 py-3 text-sm font-medium transition-opacity hover:opacity-90 ${formData.expiryPeriod === period ? "bg-ll-card-elevated text-white" : "bg-ll-input text-ll-nav-muted"}`}>
                    {period}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </SuperAdminProductFormCard>
        <SuperAdminProductFormCard title="Visual Identity" icon={<ImageIcon />}>
          <SuperAdminProductImageUpload readOnly={readOnly} imageSrc={imageSrc} />
        </SuperAdminProductFormCard>
        {!hideActions ? <SuperAdminButton type="submit" fullWidth className="normal-case tracking-normal">{labels.publish}</SuperAdminButton> : null}
      </div>
    </div>
  );
}
