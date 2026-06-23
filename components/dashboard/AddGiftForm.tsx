"use client";

import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { FormCard } from "@/components/dashboard/FormCard";
import { GiftLivePreview } from "@/components/dashboard/GiftLivePreview";
import { GiftVisualAssets } from "@/components/dashboard/GiftVisualAssets";
import { DEFAULT_GIFT_COLORS, PRODUCT_TYPE_LABELS } from "@/lib/constants/product";
import type { AddGiftFormData } from "@/lib/types/product";

function InfoIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4M12 8h.01" strokeLinecap="round" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" />
    </svg>
  );
}

function TruckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
      <path d="M15 18H9" />
      <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
      <circle cx="17" cy="18" r="2" />
      <circle cx="7" cy="18" r="2" />
    </svg>
  );
}

type AddGiftFormProps = {
  formData: AddGiftFormData;
  readOnly?: boolean;
  hideActions?: boolean;
  submitLabel?: string;
  onChange: (field: keyof Omit<AddGiftFormData, "materials" | "imagePreview">, value: string) => void;
  onImageSelect: (previewUrl: string | null) => void;
  onToggleMaterial: (id: string) => void;
  onSelectColor: (id: string) => void;
};

export function AddGiftForm({
  formData,
  readOnly = false,
  hideActions = false,
  submitLabel,
  onChange,
  onImageSelect,
  onToggleMaterial,
  onSelectColor,
}: AddGiftFormProps) {
  const labels = PRODUCT_TYPE_LABELS.gift;
  const publishLabel = submitLabel ?? labels.publish;

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <FormCard title="Product Identity" icon={<InfoIcon />}>
          <div className="flex flex-col gap-6">
            <FormField label="Product Title" htmlFor="gift-title">
              <Input
                id="gift-title"
                name="title"
                placeholder="e.g., Luxury Silk Robe Set"
                required
                value={formData.title}
                onChange={(e) => onChange("title", e.target.value)}
                readOnly={readOnly}
              />
            </FormField>
            <FormField label="Description" htmlFor="gift-description">
              <Textarea
                id="gift-description"
                name="description"
                rows={6}
                placeholder="Describe the craftsmanship, materials, and the feeling this gift evokes..."
                required
                value={formData.description}
                onChange={(e) => onChange("description", e.target.value)}
                readOnly={readOnly}
              />
            </FormField>
          </div>
        </FormCard>

        <GiftVisualAssets
          onImageSelect={onImageSelect}
          readOnly={readOnly}
          imageSrc={formData.imagePreview}
        />

        <FormCard title="Variants & Aesthetics" icon={<GlobeIcon />}>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-medium tracking-wider text-ll-label uppercase">
                Material Composition
              </span>
              <div className="flex flex-wrap gap-2">
                {formData.materials.map((material) => (
                  <button
                    key={material.id}
                    type="button"
                    disabled={readOnly}
                    onClick={() => onToggleMaterial(material.id)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-opacity hover:opacity-90 ${
                      material.active
                        ? "bg-ll-primary text-ll-bg"
                        : "bg-ll-card-elevated text-ll-nav-muted"
                    }`}
                  >
                    {material.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-xs font-medium tracking-wider text-ll-label uppercase">
                Color Palette
              </span>
              <div className="flex flex-wrap items-center gap-3">
                {DEFAULT_GIFT_COLORS.map((swatch) => {
                  const isSelected = formData.selectedColorId === swatch.id;
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      disabled={readOnly}
                      onClick={() => onSelectColor(swatch.id)}
                      className={`h-9 w-9 rounded-full border-2 transition-transform hover:scale-105 ${
                        isSelected ? "border-ll-primary" : "border-transparent"
                      }`}
                      style={{ backgroundColor: swatch.color }}
                      aria-label={`Select color ${swatch.id}`}
                    />
                  );
                })}
                {!readOnly ? (
                  <button
                    type="button"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-lg text-ll-nav-muted transition-colors hover:text-white"
                    aria-label="Add color"
                  >
                    +
                  </button>
                ) : null}
              </div>
            </div>
          </div>
        </FormCard>

        <div className="flex flex-col gap-6">
          <FormCard title="Logistics" icon={<TruckIcon />}>
            <div className="flex flex-col gap-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField label="Price ($)" htmlFor="gift-price">
                  <Input
                    id="gift-price"
                    name="price"
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    required
                    value={formData.price}
                    onChange={(e) => onChange("price", e.target.value)}
                    readOnly={readOnly}
                  />
                </FormField>
                <FormField label="Weight (kg)" htmlFor="gift-weight">
                  <Input
                    id="gift-weight"
                    name="weight"
                    type="number"
                    min="0"
                    step="0.1"
                    placeholder="0.0"
                    value={formData.weight}
                    onChange={(e) => onChange("weight", e.target.value)}
                    readOnly={readOnly}
                  />
                </FormField>
              </div>

              <div className="flex flex-col gap-3">
                <span className="text-xs font-medium tracking-wider text-ll-label uppercase">
                  Dimensions (L × W × H cm)
                </span>
                <div className="grid grid-cols-3 gap-3">
                  <Input
                    id="gift-length"
                    name="length"
                    placeholder="Length"
                    value={formData.length}
                    onChange={(e) => onChange("length", e.target.value)}
                    readOnly={readOnly}
                  />
                  <Input
                    id="gift-width"
                    name="width"
                    placeholder="Width"
                    value={formData.width}
                    onChange={(e) => onChange("width", e.target.value)}
                    readOnly={readOnly}
                  />
                  <Input
                    id="gift-height"
                    name="height"
                    placeholder="Height"
                    value={formData.height}
                    onChange={(e) => onChange("height", e.target.value)}
                    readOnly={readOnly}
                  />
                </div>
              </div>
            </div>
          </FormCard>

          {!hideActions ? (
            <div className="flex flex-col gap-3">
              <Button type="submit" fullWidth>
                {publishLabel}
              </Button>
              <button
                type="button"
                className="inline-flex w-full items-center justify-center rounded-full bg-ll-card-elevated px-6 py-3.5 text-sm font-semibold tracking-widest text-white uppercase transition-opacity hover:opacity-90"
              >
                Save as Draft
              </button>
            </div>
          ) : null}
        </div>
      </div>

      <GiftLivePreview formData={formData} />
    </div>
  );
}
