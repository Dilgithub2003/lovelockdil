import type { ExpiryPeriod, ProductType } from "@/lib/types/product";

export const PRODUCT_TYPES: { id: ProductType; label: string }[] = [
  { id: "gift", label: "Gift" },
  { id: "experience", label: "Experience" },
  { id: "voucher", label: "Voucher" },
];

export const PRODUCT_CATEGORIES = [
  "Fine Dining",
  "Spa & Wellness",
  "Travel & Getaways",
  "Jewelry & Accessories",
  "Events & Entertainment",
  "Retail",
] as const;

export const EXPIRY_PERIODS: ExpiryPeriod[] = [
  "6 Months",
  "1 Year",
  "2 Years",
  "Never Expires",
];

export const PRODUCT_TYPE_LABELS: Record<
  ProductType,
  { identity: string; publish: string }
> = {
  gift: { identity: "Product Identity", publish: "Publish Gift to Boutique" },
  experience: { identity: "Experience Identity", publish: "Publish Experience" },
  voucher: { identity: "Voucher Identity", publish: "Publish Voucher" },
};

export const DEFAULT_EXPERIENCE_INCLUSIONS = [
  { id: "dining", label: "Fine Dining / Drinks", checked: true },
  { id: "photo", label: "Professional Photography", checked: false },
  { id: "music", label: "Live Ambient Music", checked: true },
  { id: "transport", label: "Private Transport", checked: false },
] as const;

export const INITIAL_EXPERIENCE_FORM = {
  title: "",
  atmosphericDescription: "",
  pricePerCouple: "",
  maxCapacity: "10",
  duration: "2 Hours",
  locationSearch: "",
  inclusions: DEFAULT_EXPERIENCE_INCLUSIONS.map((item) => ({ ...item })),
};

export const INITIAL_VOUCHER_FORM = {
  title: "",
  description: "",
  faceValue: "",
  purchasePrice: "",
  redemptionRules: "",
  category: "Fine Dining",
  expiryPeriod: "6 Months" as ExpiryPeriod,
};

export const DEFAULT_GIFT_MATERIALS = [
  { id: "silk", label: "Mulberry Silk", active: true },
  { id: "satin", label: "Satin Finish", active: false },
] as const;

export const DEFAULT_GIFT_COLORS = [
  { id: "rose", color: "#c97b9a" },
  { id: "burgundy", color: "#8b3a5c" },
  { id: "white", color: "#ffffff" },
  { id: "charcoal", color: "#393336" },
] as const;

export const INITIAL_GIFT_FORM = {
  title: "",
  description: "",
  price: "",
  weight: "",
  length: "",
  width: "",
  height: "",
  materials: DEFAULT_GIFT_MATERIALS.map((item) => ({ ...item })),
  selectedColorId: "rose",
  imagePreview: null as string | null,
};
