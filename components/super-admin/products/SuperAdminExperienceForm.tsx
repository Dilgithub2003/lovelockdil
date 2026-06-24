"use client";

import { Select } from "@/components/ui/Select";
import { SuperAdminButton } from "@/components/super-admin/ui/SuperAdminButton";
import { SuperAdminFormField } from "@/components/super-admin/ui/SuperAdminFormField";
import { SuperAdminInput } from "@/components/super-admin/ui/SuperAdminInput";
import { SuperAdminIconInput } from "@/components/super-admin/ui/SuperAdminIconInput";
import { SuperAdminExperienceHeroUpload } from "@/components/super-admin/products/SuperAdminExperienceHeroUpload";
import { SuperAdminInclusionsList } from "@/components/super-admin/products/SuperAdminInclusionsList";
import { SuperAdminProductFormCard } from "@/components/super-admin/products/SuperAdminProductFormCard";
import { SuperAdminProductTextarea } from "@/components/super-admin/products/SuperAdminProductTextarea";
import { SUPER_ADMIN_PRODUCT_TYPE_LABELS } from "@/lib/constants/super-admin-product";
import type { SuperAdminExperienceFormData } from "@/lib/types/super-admin-product";

type SuperAdminExperienceFormProps = {
  formData: SuperAdminExperienceFormData;
  readOnly?: boolean;
  hideActions?: boolean;
  heroImageSrc?: string;
  onChange: (field: keyof Omit<SuperAdminExperienceFormData, "inclusions">, value: string) => void;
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

export function SuperAdminExperienceForm({
  formData,
  readOnly = false,
  hideActions = false,
  heroImageSrc,
  onChange,
  onToggleInclusion,
}: SuperAdminExperienceFormProps) {
  const labels = SUPER_ADMIN_PRODUCT_TYPE_LABELS.experience;

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.4fr_1fr]">
      <div className="flex flex-col gap-6">
        <section className="rounded-2xl bg-ll-card p-6 md:p-8">
          <div className="flex flex-col gap-6">
            <SuperAdminFormField label="Experience Title" htmlFor="sa-exp-title">
              <SuperAdminInput id="sa-exp-title" value={formData.title} onChange={(e) => onChange("title", e.target.value)} readOnly={readOnly} required />
            </SuperAdminFormField>
            <SuperAdminFormField label="Atmospheric Description" htmlFor="sa-exp-description">
              <SuperAdminProductTextarea id="sa-exp-description" rows={5} value={formData.atmosphericDescription} onChange={(e) => onChange("atmosphericDescription", e.target.value)} readOnly={readOnly} required />
            </SuperAdminFormField>
          </div>
        </section>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <SuperAdminProductFormCard title="Investment" icon={<BillIcon />}>
            <SuperAdminFormField label="Price Per Couple ($)" htmlFor="sa-exp-price">
              <SuperAdminInput id="sa-exp-price" type="number" min="0" step="0.01" value={formData.pricePerCouple} onChange={(e) => onChange("pricePerCouple", e.target.value)} readOnly={readOnly} required />
            </SuperAdminFormField>
          </SuperAdminProductFormCard>
          <SuperAdminProductFormCard title="Logistics" icon={<PeopleIcon />}>
            <div className="grid grid-cols-2 gap-4">
              <SuperAdminFormField label="Max Capacity" htmlFor="sa-exp-capacity">
                <SuperAdminInput id="sa-exp-capacity" type="number" min="1" value={formData.maxCapacity} onChange={(e) => onChange("maxCapacity", e.target.value)} readOnly={readOnly} required />
              </SuperAdminFormField>
              <SuperAdminFormField label="Duration" htmlFor="sa-exp-duration">
                <SuperAdminInput id="sa-exp-duration" value={formData.duration} onChange={(e) => onChange("duration", e.target.value)} readOnly={readOnly} required />
              </SuperAdminFormField>
            </div>
          </SuperAdminProductFormCard>
        </div>
        <SuperAdminProductFormCard title="Location Details" icon={<PinIcon />}>
          <SuperAdminIconInput icon={<SearchIcon />} value={formData.locationSearch} onChange={(e) => onChange("locationSearch", e.target.value)} readOnly={readOnly} placeholder="Search for a secret spot or enter address" />
          <div className="relative mt-4 min-h-[180px] overflow-hidden rounded-xl bg-ll-input">
            {!readOnly ? (
              <button type="button" className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-ll-card-elevated px-4 py-2 text-xs font-medium text-white">
                <span className="h-2 w-2 rounded-full bg-ll-primary" />Pin Location
              </button>
            ) : null}
          </div>
        </SuperAdminProductFormCard>
      </div>
      <div className="flex flex-col gap-6">
        <SuperAdminExperienceHeroUpload readOnly={readOnly} imageSrc={heroImageSrc} />
        <SuperAdminInclusionsList items={formData.inclusions} onToggle={onToggleInclusion} readOnly={readOnly} />
        {!hideActions ? <SuperAdminButton type="submit" fullWidth className="normal-case tracking-normal">{labels.publish}</SuperAdminButton> : null}
      </div>
    </div>
  );
}
