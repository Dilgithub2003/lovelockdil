"use client";

import { FormEvent, useState } from "react";
import { AddExperienceForm } from "@/components/dashboard/AddExperienceForm";
import { AddGiftForm } from "@/components/dashboard/AddGiftForm";
import { AddVoucherForm } from "@/components/dashboard/AddVoucherForm";
import { ProductTypeTabs } from "@/components/dashboard/ProductTypeTabs";
import {
  INITIAL_EXPERIENCE_FORM,
  INITIAL_GIFT_FORM,
  INITIAL_VOUCHER_FORM,
} from "@/lib/constants/product";
import type {
  AddExperienceFormData,
  AddGiftFormData,
  AddVoucherFormData,
  ProductType,
} from "@/lib/types/product";

export function AddProductForm() {
  const [productType, setProductType] = useState<ProductType>("voucher");
  const [voucherFormData, setVoucherFormData] =
    useState<AddVoucherFormData>(INITIAL_VOUCHER_FORM);
  const [experienceFormData, setExperienceFormData] =
    useState<AddExperienceFormData>(INITIAL_EXPERIENCE_FORM);
  const [giftFormData, setGiftFormData] =
    useState<AddGiftFormData>(INITIAL_GIFT_FORM);

  function handleVoucherChange(field: keyof AddVoucherFormData, value: string) {
    setVoucherFormData((current) => ({ ...current, [field]: value }));
  }

  function handleExperienceChange(
    field: keyof Omit<AddExperienceFormData, "inclusions">,
    value: string,
  ) {
    setExperienceFormData((current) => ({ ...current, [field]: value }));
  }

  function handleGiftChange(
    field: keyof Omit<AddGiftFormData, "materials" | "imagePreview">,
    value: string,
  ) {
    setGiftFormData((current) => ({ ...current, [field]: value }));
  }

  function handleGiftImageSelect(previewUrl: string | null) {
    setGiftFormData((current) => ({ ...current, imagePreview: previewUrl }));
  }

  function handleToggleMaterial(id: string) {
    setGiftFormData((current) => ({
      ...current,
      materials: current.materials.map((item) =>
        item.id === id ? { ...item, active: !item.active } : item,
      ),
    }));
  }

  function handleSelectColor(id: string) {
    setGiftFormData((current) => ({ ...current, selectedColorId: id }));
  }

  function handleToggleInclusion(id: string) {
    setExperienceFormData((current) => ({
      ...current,
      inclusions: current.inclusions.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item,
      ),
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (productType === "experience") {
      console.log("Publish experience:", experienceFormData);
      return;
    }
    if (productType === "gift") {
      console.log("Publish gift:", giftFormData);
      return;
    }
    console.log("Publish voucher:", voucherFormData);
  }

  function renderForm() {
    if (productType === "experience") {
      return (
        <AddExperienceForm
          formData={experienceFormData}
          onChange={handleExperienceChange}
          onToggleInclusion={handleToggleInclusion}
        />
      );
    }
    if (productType === "gift") {
      return (
        <AddGiftForm
          formData={giftFormData}
          onChange={handleGiftChange}
          onImageSelect={handleGiftImageSelect}
          onToggleMaterial={handleToggleMaterial}
          onSelectColor={handleSelectColor}
        />
      );
    }
    return (
      <AddVoucherForm
        formData={voucherFormData}
        onChange={handleVoucherChange}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <ProductTypeTabs activeType={productType} onChange={setProductType} />
      {renderForm()}
    </form>
  );
}
