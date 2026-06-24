"use client";

import { FormEvent, useMemo, useState } from "react";
import { notFound } from "next/navigation";
import { SuperAdminExperienceForm } from "@/components/super-admin/products/SuperAdminExperienceForm";
import { SuperAdminGiftForm } from "@/components/super-admin/products/SuperAdminGiftForm";
import { SuperAdminProductDetailHeader } from "@/components/super-admin/products/SuperAdminProductDetailHeader";
import { SuperAdminVoucherForm } from "@/components/super-admin/products/SuperAdminVoucherForm";
import { SuperAdminButton } from "@/components/super-admin/ui/SuperAdminButton";
import { SUPER_ADMIN_PRODUCT_TYPE_LABELS } from "@/lib/constants/super-admin-product";
import { superAdminVendorProductsRoute } from "@/lib/constants/super-admin-routes";
import {
  categoryToSuperAdminProductType,
  getInitialSuperAdminFormForProduct,
  getSuperAdminProductById,
  productToSuperAdminExperienceForm,
  productToSuperAdminGiftForm,
  productToSuperAdminVoucherForm,
} from "@/lib/utils/super-admin-product-mapper";
import type {
  SuperAdminExperienceFormData,
  SuperAdminGiftFormData,
  SuperAdminVoucherFormData,
} from "@/lib/types/super-admin-product";

type SuperAdminProductDetailEditorProps = {
  vendorId: string;
  productId: string;
};

export function SuperAdminProductDetailEditor({
  vendorId,
  productId,
}: SuperAdminProductDetailEditorProps) {
  const foundProduct = getSuperAdminProductById(vendorId, productId);
  if (!foundProduct) notFound();

  const product = foundProduct;

  const productType = categoryToSuperAdminProductType(product.category);
  const initial = useMemo(() => getInitialSuperAdminFormForProduct(product), [product]);

  const [isEditing, setIsEditing] = useState(false);
  const [giftFormData, setGiftFormData] = useState<SuperAdminGiftFormData>(
    productType === "gift" ? (initial.data as SuperAdminGiftFormData) : productToSuperAdminGiftForm(product),
  );
  const [experienceFormData, setExperienceFormData] = useState<SuperAdminExperienceFormData>(
    productType === "experience"
      ? (initial.data as SuperAdminExperienceFormData)
      : productToSuperAdminExperienceForm(product),
  );
  const [voucherFormData, setVoucherFormData] = useState<SuperAdminVoucherFormData>(
    productType === "voucher"
      ? (initial.data as SuperAdminVoucherFormData)
      : productToSuperAdminVoucherForm(product),
  );

  const categoryLabel = SUPER_ADMIN_PRODUCT_TYPE_LABELS[productType].category;
  const readOnly = !isEditing;

  function handleCancelEdit() {
    const reset = getInitialSuperAdminFormForProduct(product);
    if (reset.type === "gift") setGiftFormData(reset.data as SuperAdminGiftFormData);
    if (reset.type === "experience") setExperienceFormData(reset.data as SuperAdminExperienceFormData);
    if (reset.type === "voucher") setVoucherFormData(reset.data as SuperAdminVoucherFormData);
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
        <SuperAdminGiftForm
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
        <SuperAdminExperienceForm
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
      <SuperAdminVoucherForm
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
      <SuperAdminProductDetailHeader
        title={product.name}
        categoryLabel={categoryLabel}
        backHref={superAdminVendorProductsRoute(vendorId)}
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
          <SuperAdminButton type="submit" className="normal-case tracking-normal">
            Save Changes
          </SuperAdminButton>
        </div>
      ) : null}
    </form>
  );
}
