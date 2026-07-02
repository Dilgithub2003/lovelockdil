"use client";

import { VenderAdminButton } from "@/components/vender-admin/ui/VenderAdminButton";
import { VenderAdminFormField } from "@/components/vender-admin/ui/VenderAdminFormField";
import { VenderAdminInput } from "@/components/vender-admin/ui/VenderAdminInput";
import { VenderAdminGiftLivePreview } from "@/components/vender-admin/products/VenderAdminGiftLivePreview";
import { VenderAdminGiftVisualAssets } from "@/components/vender-admin/products/VenderAdminGiftVisualAssets";
import { VenderAdminProductFormCard } from "@/components/vender-admin/products/VenderAdminProductFormCard";
import { VenderAdminProductTextarea } from "@/components/vender-admin/products/VenderAdminProductTextarea";
import {
  VENDER_ADMIN_DEFAULT_GIFT_COLORS,
  VENDER_ADMIN_PRODUCT_TYPE_LABELS,
} from "@/lib/constants/vender-admin-product";
import type { VenderAdminGiftFormData } from "@/lib/types/vender-admin-product";

type VenderAdminGiftFormProps = {
  formData: VenderAdminGiftFormData;
  readOnly?: boolean;
  hideActions?: boolean;
  onChange: (field: keyof Omit<VenderAdminGiftFormData, "materials" | "imagePreview">, value: string) => void;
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

export function VenderAdminGiftForm({
  formData,
  readOnly = false,
  hideActions = false,
  onChange,
  onImageSelect,
  onToggleMaterial,
  onSelectColor,
}: VenderAdminGiftFormProps) {
  const labels = VENDER_ADMIN_PRODUCT_TYPE_LABELS.gift;

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <VenderAdminProductFormCard title={labels.identity} icon={<InfoIcon />}>
          <div className="flex flex-col gap-6">
            <VenderAdminFormField label="Product Title" htmlFor="sa-gift-title">
              <VenderAdminInput id="va-gift-title" value={formData.title} onChange={(e) => onChange("title", e.target.value)} readOnly={readOnly} required />
            </VenderAdminFormField>
            <VenderAdminFormField label="Description" htmlFor="sa-gift-description">
              <VenderAdminProductTextarea id="va-gift-description" rows={6} value={formData.description} onChange={(e) => onChange("description", e.target.value)} readOnly={readOnly} required />
            </VenderAdminFormField>
          </div>
        </VenderAdminProductFormCard>

        <VenderAdminGiftVisualAssets onImageSelect={onImageSelect} readOnly={readOnly} imageSrc={formData.imagePreview} />

        <VenderAdminProductFormCard title="Variants & Aesthetics" icon={<GlobeIcon />}>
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
                {VENDER_ADMIN_DEFAULT_GIFT_COLORS.map((swatch) => (
                  <button key={swatch.id} type="button" disabled={readOnly} onClick={() => onSelectColor(swatch.id)} className={`h-9 w-9 rounded-full border-2 transition-transform hover:scale-105 ${formData.selectedColorId === swatch.id ? "border-ll-primary" : "border-transparent"}`} style={{ backgroundColor: swatch.color }} aria-label={`Select color ${swatch.id}`} />
                ))}
              </div>
            </div>
          </div>
        </VenderAdminProductFormCard>

        <div className="flex flex-col gap-6">
          <VenderAdminProductFormCard title="Logistics" icon={<TruckIcon />}>
            <div className="flex flex-col gap-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <VenderAdminFormField label="Price ($)" htmlFor="sa-gift-price">
                  <VenderAdminInput id="va-gift-price" type="number" min="0" step="0.01" value={formData.price} onChange={(e) => onChange("price", e.target.value)} readOnly={readOnly} required />
                </VenderAdminFormField>
                <VenderAdminFormField label="Weight (kg)" htmlFor="sa-gift-weight">
                  <VenderAdminInput id="va-gift-weight" type="number" min="0" step="0.1" value={formData.weight} onChange={(e) => onChange("weight", e.target.value)} readOnly={readOnly} />
                </VenderAdminFormField>
              </div>
              <div className="flex flex-col gap-3">
                <span className="text-xs font-medium tracking-wider text-ll-label uppercase">Dimensions (L × W × H cm)</span>
                <div className="grid grid-cols-3 gap-3">
                  <VenderAdminInput value={formData.length} onChange={(e) => onChange("length", e.target.value)} readOnly={readOnly} placeholder="Length" />
                  <VenderAdminInput value={formData.width} onChange={(e) => onChange("width", e.target.value)} readOnly={readOnly} placeholder="Width" />
                  <VenderAdminInput value={formData.height} onChange={(e) => onChange("height", e.target.value)} readOnly={readOnly} placeholder="Height" />
                </div>
              </div>
            </div>
          </VenderAdminProductFormCard>
          {!hideActions ? (
            <VenderAdminButton type="submit" fullWidth className="normal-case tracking-normal">{labels.publish}</VenderAdminButton>
          ) : null}
        </div>
      </div>
      <VenderAdminGiftLivePreview formData={formData} />
    </div>
  );
}
