"use client";

import { SuperAdminButton } from "@/components/super-admin/ui/SuperAdminButton";
import { SuperAdminFormField } from "@/components/super-admin/ui/SuperAdminFormField";
import { SuperAdminInput } from "@/components/super-admin/ui/SuperAdminInput";
import { SuperAdminGiftLivePreview } from "@/components/super-admin/products/SuperAdminGiftLivePreview";
import { SuperAdminGiftVisualAssets } from "@/components/super-admin/products/SuperAdminGiftVisualAssets";
import { SuperAdminProductFormCard } from "@/components/super-admin/products/SuperAdminProductFormCard";
import { SuperAdminProductTextarea } from "@/components/super-admin/products/SuperAdminProductTextarea";
import {
  SUPER_ADMIN_DEFAULT_GIFT_COLORS,
  SUPER_ADMIN_PRODUCT_TYPE_LABELS,
} from "@/lib/constants/super-admin-product";
import type { SuperAdminGiftFormData } from "@/lib/types/super-admin-product";

type SuperAdminGiftFormProps = {
  formData: SuperAdminGiftFormData;
  readOnly?: boolean;
  hideActions?: boolean;
  onChange: (field: keyof Omit<SuperAdminGiftFormData, "materials" | "imagePreview">, value: string) => void;
  onImageSelect: (previewUrl: string | null) => void;
  onToggleMaterial: (id: string) => void;
  onSelectColor: (id: string) => void;
};

function InfoIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" strokeLinecap="round" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" />
    </svg>
  );
}

function TruckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" /><path d="M15 18H9" /><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" /><circle cx="17" cy="18" r="2" /><circle cx="7" cy="18" r="2" />
    </svg>
  );
}

export function SuperAdminGiftForm({
  formData,
  readOnly = false,
  hideActions = false,
  onChange,
  onImageSelect,
  onToggleMaterial,
  onSelectColor,
}: SuperAdminGiftFormProps) {
  const labels = SUPER_ADMIN_PRODUCT_TYPE_LABELS.gift;

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SuperAdminProductFormCard title={labels.identity} icon={<InfoIcon />}>
          <div className="flex flex-col gap-6">
            <SuperAdminFormField label="Product Title" htmlFor="sa-gift-title">
              <SuperAdminInput id="sa-gift-title" value={formData.title} onChange={(e) => onChange("title", e.target.value)} readOnly={readOnly} required />
            </SuperAdminFormField>
            <SuperAdminFormField label="Description" htmlFor="sa-gift-description">
              <SuperAdminProductTextarea id="sa-gift-description" rows={6} value={formData.description} onChange={(e) => onChange("description", e.target.value)} readOnly={readOnly} required />
            </SuperAdminFormField>
          </div>
        </SuperAdminProductFormCard>

        <SuperAdminGiftVisualAssets onImageSelect={onImageSelect} readOnly={readOnly} imageSrc={formData.imagePreview} />

        <SuperAdminProductFormCard title="Variants & Aesthetics" icon={<GlobeIcon />}>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-medium tracking-wider text-ll-label uppercase">Material Composition</span>
              <div className="flex flex-wrap gap-2">
                {formData.materials.map((material) => (
                  <button key={material.id} type="button" disabled={readOnly} onClick={() => onToggleMaterial(material.id)} className={`rounded-full px-4 py-2 text-sm font-medium transition-opacity hover:opacity-90 ${material.active ? "bg-ll-primary text-ll-bg" : "bg-ll-card-elevated text-ll-nav-muted"}`}>
                    {material.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-xs font-medium tracking-wider text-ll-label uppercase">Color Palette</span>
              <div className="flex flex-wrap items-center gap-3">
                {SUPER_ADMIN_DEFAULT_GIFT_COLORS.map((swatch) => (
                  <button key={swatch.id} type="button" disabled={readOnly} onClick={() => onSelectColor(swatch.id)} className={`h-9 w-9 rounded-full border-2 transition-transform hover:scale-105 ${formData.selectedColorId === swatch.id ? "border-ll-primary" : "border-transparent"}`} style={{ backgroundColor: swatch.color }} aria-label={`Select color ${swatch.id}`} />
                ))}
              </div>
            </div>
          </div>
        </SuperAdminProductFormCard>

        <div className="flex flex-col gap-6">
          <SuperAdminProductFormCard title="Logistics" icon={<TruckIcon />}>
            <div className="flex flex-col gap-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <SuperAdminFormField label="Price ($)" htmlFor="sa-gift-price">
                  <SuperAdminInput id="sa-gift-price" type="number" min="0" step="0.01" value={formData.price} onChange={(e) => onChange("price", e.target.value)} readOnly={readOnly} required />
                </SuperAdminFormField>
                <SuperAdminFormField label="Weight (kg)" htmlFor="sa-gift-weight">
                  <SuperAdminInput id="sa-gift-weight" type="number" min="0" step="0.1" value={formData.weight} onChange={(e) => onChange("weight", e.target.value)} readOnly={readOnly} />
                </SuperAdminFormField>
              </div>
              <div className="flex flex-col gap-3">
                <span className="text-xs font-medium tracking-wider text-ll-label uppercase">Dimensions (L × W × H cm)</span>
                <div className="grid grid-cols-3 gap-3">
                  <SuperAdminInput value={formData.length} onChange={(e) => onChange("length", e.target.value)} readOnly={readOnly} placeholder="Length" />
                  <SuperAdminInput value={formData.width} onChange={(e) => onChange("width", e.target.value)} readOnly={readOnly} placeholder="Width" />
                  <SuperAdminInput value={formData.height} onChange={(e) => onChange("height", e.target.value)} readOnly={readOnly} placeholder="Height" />
                </div>
              </div>
            </div>
          </SuperAdminProductFormCard>
          {!hideActions ? (
            <SuperAdminButton type="submit" fullWidth className="normal-case tracking-normal">{labels.publish}</SuperAdminButton>
          ) : null}
        </div>
      </div>
      <SuperAdminGiftLivePreview formData={formData} />
    </div>
  );
}
