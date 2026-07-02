import type { VenderAdminExpiryPeriod, VenderAdminProductType } from "@/lib/types/vender-admin-product";

export const VENDER_ADMIN_PRODUCT_CATEGORIES = [
  "Fine Dining",
  "Spa & Wellness",
  "Travel & Getaways",
  "Jewelry & Accessories",
  "Events & Entertainment",
  "Retail",
] as const;

export const VENDER_ADMIN_EXPIRY_PERIODS: VenderAdminExpiryPeriod[] = [
  "6 Months",
  "1 Year",
  "2 Years",
  "Never Expires",
];

export const VENDER_ADMIN_PRODUCT_TYPE_LABELS: Record<
  VenderAdminProductType,
  { identity: string; publish: string; category: string }
> = {
  gift: {
    identity: "Product Identity",
    publish: "Publish Gift to Boutique",
    category: "Gift Product",
  },
  experience: {
    identity: "Experience Identity",
    publish: "Publish Experience",
    category: "Experience",
  },
  voucher: {
    identity: "Voucher Identity",
    publish: "Publish Voucher",
    category: "Voucher",
  },
};

export const VENDER_ADMIN_DEFAULT_EXPERIENCE_INCLUSIONS = [
  { id: "dining", label: "Fine Dining / Drinks", checked: true },
  { id: "photo", label: "Professional Photography", checked: false },
  { id: "music", label: "Live Ambient Music", checked: true },
  { id: "transport", label: "Private Transport", checked: false },
] as const;

export const VENDER_ADMIN_DEFAULT_GIFT_MATERIALS = [
  { id: "silk", label: "Mulberry Silk", active: true },
  { id: "satin", label: "Satin Finish", active: false },
] as const;

export const VENDER_ADMIN_DEFAULT_GIFT_COLORS = [
  { id: "rose", color: "#c97b9a" },
  { id: "burgundy", color: "#8b3a5c" },
  { id: "white", color: "#ffffff" },
  { id: "charcoal", color: "#393336" },
] as const;
