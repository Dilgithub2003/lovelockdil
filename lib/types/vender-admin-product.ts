export type VenderAdminProductType = "gift" | "experience" | "voucher";

export type VenderAdminExpiryPeriod = "6 Months" | "1 Year" | "2 Years" | "Never Expires";

export type VenderAdminVoucherFormData = {
  title: string;
  description: string;
  faceValue: string;
  purchasePrice: string;
  redemptionRules: string;
  category: string;
  expiryPeriod: VenderAdminExpiryPeriod;
};

export type VenderAdminInclusionItem = {
  id: string;
  label: string;
  checked: boolean;
};

export type VenderAdminExperienceFormData = {
  title: string;
  atmosphericDescription: string;
  pricePerCouple: string;
  maxCapacity: string;
  duration: string;
  locationSearch: string;
  inclusions: VenderAdminInclusionItem[];
};

export type VenderAdminGiftFormData = {
  title: string;
  description: string;
  price: string;
  weight: string;
  length: string;
  width: string;
  height: string;
  materials: { id: string; label: string; active: boolean }[];
  selectedColorId: string;
  imagePreview: string | null;
};
