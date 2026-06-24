export type SuperAdminProductType = "gift" | "experience" | "voucher";

export type SuperAdminExpiryPeriod = "6 Months" | "1 Year" | "2 Years" | "Never Expires";

export type SuperAdminVoucherFormData = {
  title: string;
  description: string;
  faceValue: string;
  purchasePrice: string;
  redemptionRules: string;
  category: string;
  expiryPeriod: SuperAdminExpiryPeriod;
};

export type SuperAdminInclusionItem = {
  id: string;
  label: string;
  checked: boolean;
};

export type SuperAdminExperienceFormData = {
  title: string;
  atmosphericDescription: string;
  pricePerCouple: string;
  maxCapacity: string;
  duration: string;
  locationSearch: string;
  inclusions: SuperAdminInclusionItem[];
};

export type SuperAdminGiftFormData = {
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
