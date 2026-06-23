export type ProductType = "gift" | "experience" | "voucher";

export type ExpiryPeriod = "6 Months" | "1 Year" | "2 Years" | "Never Expires";

export type AddVoucherFormData = {
  title: string;
  description: string;
  faceValue: string;
  purchasePrice: string;
  redemptionRules: string;
  category: string;
  expiryPeriod: ExpiryPeriod;
};

export type InclusionItem = {
  id: string;
  label: string;
  checked: boolean;
};

export type AddExperienceFormData = {
  title: string;
  atmosphericDescription: string;
  pricePerCouple: string;
  maxCapacity: string;
  duration: string;
  locationSearch: string;
  inclusions: InclusionItem[];
};

export type AddGiftFormData = {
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

export type AddProductFormData = AddVoucherFormData;
