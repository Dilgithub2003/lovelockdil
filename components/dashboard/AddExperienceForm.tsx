"use client";

import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import { IconInput } from "@/components/ui/IconInput";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { ExperienceHeroUpload } from "@/components/dashboard/ExperienceHeroUpload";
import { FormCard } from "@/components/dashboard/FormCard";
import { InclusionsList } from "@/components/dashboard/InclusionsList";
import { PRODUCT_TYPE_LABELS } from "@/lib/constants/product";
import type { AddExperienceFormData } from "@/lib/types/product";

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" strokeLinecap="round" />
    </svg>
  );
}

function BillIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect width="20" height="14" x="2" y="5" rx="2" />
      <path d="M12 9v6M9 12h6" strokeLinecap="round" />
    </svg>
  );
}

function PeopleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

type AddExperienceFormProps = {
  formData: AddExperienceFormData;
  readOnly?: boolean;
  hideActions?: boolean;
  submitLabel?: string;
  heroImageSrc?: string;
  onChange: (field: keyof Omit<AddExperienceFormData, "inclusions">, value: string) => void;
  onToggleInclusion: (id: string) => void;
};

export function AddExperienceForm({
  formData,
  readOnly = false,
  hideActions = false,
  submitLabel,
  heroImageSrc,
  onChange,
  onToggleInclusion,
}: AddExperienceFormProps) {
  const labels = PRODUCT_TYPE_LABELS.experience;
  const publishLabel = submitLabel ?? labels.publish;

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.4fr_1fr]">
      <div className="flex flex-col gap-6">
        <section className="rounded-2xl bg-ll-card p-6 md:p-8">
          <div className="flex flex-col gap-6">
            <FormField label="Experience Title" htmlFor="experience-title">
              <Input
                id="experience-title"
                name="title"
                placeholder="e.g., Moonlit Rooftop Dinner"
                required
                value={formData.title}
                onChange={(e) => onChange("title", e.target.value)}
                readOnly={readOnly}
              />
            </FormField>
            <FormField label="Atmospheric Description" htmlFor="atmospheric-description">
              <Textarea
                id="atmospheric-description"
                name="atmosphericDescription"
                rows={5}
                placeholder="Paint the scene — ambiance, setting, and what makes this unforgettable..."
                required
                value={formData.atmosphericDescription}
                onChange={(e) => onChange("atmosphericDescription", e.target.value)}
                readOnly={readOnly}
              />
            </FormField>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <FormCard title="Investment" icon={<BillIcon />}>
            <FormField label="Price Per Couple ($)" htmlFor="price-per-couple">
              <Input
                id="price-per-couple"
                name="pricePerCouple"
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                required
                value={formData.pricePerCouple}
                onChange={(e) => onChange("pricePerCouple", e.target.value)}
                readOnly={readOnly}
              />
            </FormField>
          </FormCard>

          <FormCard title="Logistics" icon={<PeopleIcon />}>
            <div className="grid grid-cols-2 gap-4">
              <FormField label="Max Capacity" htmlFor="max-capacity">
                <Input
                  id="max-capacity"
                  name="maxCapacity"
                  type="number"
                  min="1"
                  placeholder="10"
                  required
                  value={formData.maxCapacity}
                  onChange={(e) => onChange("maxCapacity", e.target.value)}
                  readOnly={readOnly}
                />
              </FormField>
              <FormField label="Duration" htmlFor="duration">
                <Input
                  id="duration"
                  name="duration"
                  placeholder="2 Hours"
                  required
                  value={formData.duration}
                  onChange={(e) => onChange("duration", e.target.value)}
                  readOnly={readOnly}
                />
              </FormField>
            </div>
          </FormCard>
        </div>

        <FormCard title="Location Details" icon={<PinIcon />}>
          <IconInput
            id="location-search"
            name="locationSearch"
            icon={<SearchIcon />}
            placeholder="Search for a secret spot or enter address"
            value={formData.locationSearch}
            onChange={(e) => onChange("locationSearch", e.target.value)}
            readOnly={readOnly}
          />
          <div className="relative mt-4 min-h-[180px] overflow-hidden rounded-xl bg-ll-input">
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  "linear-gradient(#ffffff08 1px, transparent 1px), linear-gradient(90deg, #ffffff08 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
              aria-hidden
            />
            {!readOnly ? (
              <button
                type="button"
                className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-ll-card-elevated px-4 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90"
              >
                <span className="h-2 w-2 rounded-full bg-ll-primary" />
                Pin Location
              </button>
            ) : null}
          </div>
        </FormCard>
      </div>

      <div className="flex flex-col gap-6">
        <ExperienceHeroUpload readOnly={readOnly} imageSrc={heroImageSrc} />
        <InclusionsList
          items={formData.inclusions}
          onToggle={onToggleInclusion}
          readOnly={readOnly}
        />

        {!hideActions ? (
          <section className="rounded-2xl bg-ll-card p-6 md:p-8">
            <Button type="submit" fullWidth className="normal-case tracking-normal">
              {publishLabel}
            </Button>
            <div className="mt-4 text-center">
              <button
                type="button"
                className="text-xs font-medium tracking-widest text-ll-text-muted uppercase transition-opacity hover:opacity-80"
              >
                Save as Draft
              </button>
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
