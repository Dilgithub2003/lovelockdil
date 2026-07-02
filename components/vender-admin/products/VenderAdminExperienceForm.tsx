"use client";

import { Select } from "@/components/ui/Select";
import { VenderAdminButton } from "@/components/vender-admin/ui/VenderAdminButton";
import { VenderAdminFormField } from "@/components/vender-admin/ui/VenderAdminFormField";
import { VenderAdminInput } from "@/components/vender-admin/ui/VenderAdminInput";
import { VenderAdminIconInput } from "@/components/vender-admin/ui/VenderAdminIconInput";
import { VenderAdminExperienceHeroUpload } from "@/components/vender-admin/products/VenderAdminExperienceHeroUpload";
import { VenderAdminInclusionsList } from "@/components/vender-admin/products/VenderAdminInclusionsList";
import { VenderAdminProductFormCard } from "@/components/vender-admin/products/VenderAdminProductFormCard";
import { VenderAdminProductTextarea } from "@/components/vender-admin/products/VenderAdminProductTextarea";
import { VENDER_ADMIN_PRODUCT_TYPE_LABELS } from "@/lib/constants/vender-admin-product";
import type { VenderAdminExperienceFormData } from "@/lib/types/vender-admin-product";

type VenderAdminExperienceFormProps = {
  formData: VenderAdminExperienceFormData;
  readOnly?: boolean;
  hideActions?: boolean;
  heroImageSrc?: string;
  onChange: (field: keyof Omit<VenderAdminExperienceFormData, "inclusions">, value: string) => void;
  onToggleInclusion: (id: string) => void;
};

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" strokeLinecap="round" />
    </svg>
  );
}

function BillIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><rect width="20" height="14" x="2" y="5" rx="2" /><path d="M12 9v6M9 12h6" strokeLinecap="round" /></svg>;
}

function PeopleIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
}

function PinIcon() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>;
}

export function VenderAdminExperienceForm({
  formData,
  readOnly = false,
  hideActions = false,
  heroImageSrc,
  onChange,
  onToggleInclusion,
}: VenderAdminExperienceFormProps) {
  const labels = VENDER_ADMIN_PRODUCT_TYPE_LABELS.experience;

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.4fr_1fr]">
      <div className="flex flex-col gap-6">
        <section className="rounded-2xl bg-ll-card p-6 md:p-8">
          <div className="flex flex-col gap-6">
            <VenderAdminFormField label="Experience Title" htmlFor="sa-exp-title">
              <VenderAdminInput id="va-exp-title" value={formData.title} onChange={(e) => onChange("title", e.target.value)} readOnly={readOnly} required />
            </VenderAdminFormField>
            <VenderAdminFormField label="Atmospheric Description" htmlFor="sa-exp-description">
              <VenderAdminProductTextarea id="va-exp-description" rows={5} value={formData.atmosphericDescription} onChange={(e) => onChange("atmosphericDescription", e.target.value)} readOnly={readOnly} required />
            </VenderAdminFormField>
          </div>
        </section>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <VenderAdminProductFormCard title="Investment" icon={<BillIcon />}>
            <VenderAdminFormField label="Price Per Couple ($)" htmlFor="sa-exp-price">
              <VenderAdminInput id="va-exp-price" type="number" min="0" step="0.01" value={formData.pricePerCouple} onChange={(e) => onChange("pricePerCouple", e.target.value)} readOnly={readOnly} required />
            </VenderAdminFormField>
          </VenderAdminProductFormCard>
          <VenderAdminProductFormCard title="Logistics" icon={<PeopleIcon />}>
            <div className="grid grid-cols-2 gap-4">
              <VenderAdminFormField label="Max Capacity" htmlFor="sa-exp-capacity">
                <VenderAdminInput id="va-exp-capacity" type="number" min="1" value={formData.maxCapacity} onChange={(e) => onChange("maxCapacity", e.target.value)} readOnly={readOnly} required />
              </VenderAdminFormField>
              <VenderAdminFormField label="Duration" htmlFor="sa-exp-duration">
                <VenderAdminInput id="va-exp-duration" value={formData.duration} onChange={(e) => onChange("duration", e.target.value)} readOnly={readOnly} required />
              </VenderAdminFormField>
            </div>
          </VenderAdminProductFormCard>
        </div>
        <VenderAdminProductFormCard title="Location Details" icon={<PinIcon />}>
          <VenderAdminIconInput icon={<SearchIcon />} value={formData.locationSearch} onChange={(e) => onChange("locationSearch", e.target.value)} readOnly={readOnly} placeholder="Search for a secret spot or enter address" />
          <div className="relative mt-4 min-h-[180px] overflow-hidden rounded-xl bg-ll-input">
            {!readOnly ? (
              <button type="button" className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-ll-card-elevated px-4 py-2 text-xs font-medium text-white">
                <span className="h-2 w-2 rounded-full bg-ll-primary" />Pin Location
              </button>
            ) : null}
          </div>
        </VenderAdminProductFormCard>
      </div>
      <div className="flex flex-col gap-6">
        <VenderAdminExperienceHeroUpload readOnly={readOnly} imageSrc={heroImageSrc} />
        <VenderAdminInclusionsList items={formData.inclusions} onToggle={onToggleInclusion} readOnly={readOnly} />
        {!hideActions ? <VenderAdminButton type="submit" fullWidth className="normal-case tracking-normal">{labels.publish}</VenderAdminButton> : null}
      </div>
    </div>
  );
}
