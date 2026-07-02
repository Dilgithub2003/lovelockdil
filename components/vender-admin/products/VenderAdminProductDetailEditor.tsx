"use client";

import { FormEvent, useMemo, useState } from "react";
import { notFound } from "next/navigation";
import { VenderAdminExperienceForm } from "@/components/vender-admin/products/VenderAdminExperienceForm";
import { VenderAdminGiftForm } from "@/components/vender-admin/products/VenderAdminGiftForm";
import { VenderAdminProductDetailHeader } from "@/components/vender-admin/products/VenderAdminProductDetailHeader";
import { VenderAdminVoucherForm } from "@/components/vender-admin/products/VenderAdminVoucherForm";
import { VenderAdminButton } from "@/components/vender-admin/ui/VenderAdminButton";
import { VENDER_ADMIN_PRODUCT_TYPE_LABELS } from "@/lib/constants/vender-admin-product";
import { venderAdminVendorProductsRoute } from "@/lib/constants/vender-admin-routes";
import {
  categoryToVenderAdminProductType,
  getInitialVenderAdminFormForProduct,
  getVenderAdminProductById,
  productToVenderAdminExperienceForm,
  productToVenderAdminGiftForm,
  productToVenderAdminVoucherForm,
} from "@/lib/utils/vender-admin-product-mapper";
import type {
  VenderAdminExperienceFormData,
  VenderAdminGiftFormData,
  VenderAdminVoucherFormData,
} from "@/lib/types/vender-admin-product";

type VenderAdminProductDetailEditorProps = {
  vendorId: string;
  productId: string;
};

export function VenderAdminProductDetailEditor({
  vendorId,
  productId,
}: VenderAdminProductDetailEditorProps) {
  const foundProduct = getVenderAdminProductById(vendorId, productId);
  if (!foundProduct) notFound();

  const product = foundProduct;
  const productType = categoryToVenderAdminProductType(product.category);
  const initial = useMemo(() => getInitialVenderAdminFormForProduct(product), [product]);

  const [isEditing, setIsEditing] = useState(false);
  const [giftFormData, setGiftFormData] = useState<VenderAdminGiftFormData>(
    productType === "gift" ? (initial.data as VenderAdminGiftFormData) : productToVenderAdminGiftForm(product),
  );
  const [experienceFormData, setExperienceFormData] = useState<VenderAdminExperienceFormData>(
    productType === "experience"
      ? (initial.data as VenderAdminExperienceFormData)
      : productToVenderAdminExperienceForm(product),
  );
  const [voucherFormData, setVoucherFormData] = useState<VenderAdminVoucherFormData>(
    productType === "voucher"
      ? (initial.data as VenderAdminVoucherFormData)
      : productToVenderAdminVoucherForm(product),
  );

  const categoryLabel = VENDER_ADMIN_PRODUCT_TYPE_LABELS[productType].category;
  const readOnly = !isEditing;

  function handleCancelEdit() {
    const reset = getInitialVenderAdminFormForProduct(product);
    if (reset.type === "gift") setGiftFormData(reset.data as VenderAdminGiftFormData);
    if (reset.type === "experience") setExperienceFormData(reset.data as VenderAdminExperienceFormData);
    if (reset.type === "voucher") setVoucherFormData(reset.data as VenderAdminVoucherFormData);
    setIsEditing(false);
  }

  function handleToggleEdit() {
    if (isEditing) {
      handleCancelEdit();
      return;
    }
    setIsEditing(true);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isEditing) return;
    setIsEditing(false);
  }

  function renderForm() {
    if (productType === "gift") {
      return (
        <VenderAdminGiftForm
          formData={giftFormData}
          readOnly={readOnly}
          hideActions
          onChange={(field, value) => setGiftFormData((current) => ({ ...current, [field]: value }))}
          onImageSelect={(previewUrl) =>
            setGiftFormData((current) => ({ ...current, imagePreview: previewUrl ?? product.image }))
          }
          onToggleMaterial={(id) =>
            setGiftFormData((current) => ({
              ...current,
              materials: current.materials.map((item) =>
                item.id === id ? { ...item, active: !item.active } : item,
              ),
            }))
          }
          onSelectColor={(id) => setGiftFormData((current) => ({ ...current, selectedColorId: id }))}
        />
      );
    }

    if (productType === "experience") {
      return (
        <VenderAdminExperienceForm
          formData={experienceFormData}
          readOnly={readOnly}
          hideActions
          heroImageSrc={product.image}
          onChange={(field, value) =>
            setExperienceFormData((current) => ({ ...current, [field]: value }))
          }
          onToggleInclusion={(id) =>
            setExperienceFormData((current) => ({
              ...current,
              inclusions: current.inclusions.map((item) =>
                item.id === id ? { ...item, checked: !item.checked } : item,
              ),
            }))
          }
        />
      );
    }

    return (
      <VenderAdminVoucherForm
        formData={voucherFormData}
        readOnly={readOnly}
        hideActions
        imageSrc={product.image}
        onChange={(field, value) =>
          setVoucherFormData((current) => ({ ...current, [field]: value }))
        }
      />
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <VenderAdminProductDetailHeader
        title={product.name}
        categoryLabel={categoryLabel}
        backHref={venderAdminVendorProductsRoute(vendorId)}
        isEditing={isEditing}
        onToggleEdit={handleToggleEdit}
      />
      {renderForm()}
      {isEditing ? (
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={handleCancelEdit}
            className="inline-flex items-center justify-center rounded-full bg-ll-card-elevated px-6 py-3.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Cancel
          </button>
          <VenderAdminButton type="submit" className="normal-case tracking-normal">
            Save Changes
          </VenderAdminButton>
        </div>
      ) : null}
    </form>
  );
}
