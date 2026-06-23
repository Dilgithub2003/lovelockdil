"use client";

import { FormEvent, useMemo, useState } from "react";
import { notFound } from "next/navigation";
import { AddExperienceForm } from "@/components/dashboard/AddExperienceForm";
import { AddGiftForm } from "@/components/dashboard/AddGiftForm";
import { AddVoucherForm } from "@/components/dashboard/AddVoucherForm";
import { ProductDetailHeader } from "@/components/dashboard/ProductDetailHeader";
import { Button } from "@/components/ui/Button";
import {
  categoryToProductType,
  getInitialFormForProduct,
  getProductById,
  productToExperienceForm,
  productToGiftForm,
  productToVoucherForm,
} from "@/lib/utils/product-mapper";
import type {
  AddExperienceFormData,
  AddGiftFormData,
  AddVoucherFormData,
} from "@/lib/types/product";

const CATEGORY_LABELS = {
  gift: "Gift Product",
  experiences: "Experience",
  vouchers: "Voucher",
} as const;

type ProductDetailEditorProps = {
  productId: string;
};

export function ProductDetailEditor({ productId }: ProductDetailEditorProps) {
  const foundProduct = getProductById(productId);
  if (!foundProduct) notFound();

  const product = foundProduct;

  const productType = categoryToProductType(product.category);
  const initial = useMemo(() => getInitialFormForProduct(product), [product]);

  const [isEditing, setIsEditing] = useState(false);
  const [giftFormData, setGiftFormData] = useState<AddGiftFormData>(
    productType === "gift" ? (initial.data as AddGiftFormData) : productToGiftForm(product),
  );
  const [experienceFormData, setExperienceFormData] = useState<AddExperienceFormData>(
    productType === "experience"
      ? (initial.data as AddExperienceFormData)
      : productToExperienceForm(product),
  );
  const [voucherFormData, setVoucherFormData] = useState<AddVoucherFormData>(
    productType === "voucher"
      ? (initial.data as AddVoucherFormData)
      : productToVoucherForm(product),
  );

  const categoryLabel = CATEGORY_LABELS[product.category];
  const readOnly = !isEditing;

  function handleCancelEdit() {
    const reset = getInitialFormForProduct(product);
    if (reset.type === "gift") setGiftFormData(reset.data as AddGiftFormData);
    if (reset.type === "experience")
      setExperienceFormData(reset.data as AddExperienceFormData);
    if (reset.type === "voucher")
      setVoucherFormData(reset.data as AddVoucherFormData);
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
    console.log("Save product:", productId, {
      type: productType,
      gift: giftFormData,
      experience: experienceFormData,
      voucher: voucherFormData,
    });
    setIsEditing(false);
  }

  function renderForm() {
    if (productType === "gift") {
      return (
        <AddGiftForm
          formData={giftFormData}
          readOnly={readOnly}
          hideActions
          onChange={(field, value) =>
            setGiftFormData((current) => ({ ...current, [field]: value }))
          }
          onImageSelect={(previewUrl) =>
            setGiftFormData((current) => ({
              ...current,
              imagePreview: previewUrl ?? product.image,
            }))
          }
          onToggleMaterial={(id) =>
            setGiftFormData((current) => ({
              ...current,
              materials: current.materials.map((item) =>
                item.id === id ? { ...item, active: !item.active } : item,
              ),
            }))
          }
          onSelectColor={(id) =>
            setGiftFormData((current) => ({ ...current, selectedColorId: id }))
          }
        />
      );
    }

    if (productType === "experience") {
      return (
        <AddExperienceForm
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
      <AddVoucherForm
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
      <ProductDetailHeader
        title={product.name}
        categoryLabel={categoryLabel}
        isEditing={isEditing}
        onToggleEdit={handleToggleEdit}
      />
      {renderForm()}
      {isEditing ? (
        <div className="mt-6 flex justify-end gap-3">
          <Button type="button" variant="ghost" onClick={handleCancelEdit}>
            Cancel
          </Button>
          <Button type="submit" className="normal-case tracking-normal">
            Save Changes
          </Button>
        </div>
      ) : null}
    </form>
  );
}
