import {
  SUPER_ADMIN_DEFAULT_EXPERIENCE_INCLUSIONS,
  SUPER_ADMIN_DEFAULT_GIFT_MATERIALS,
} from "@/lib/constants/super-admin-product";
import { getSuperAdminVendorProductById } from "@/lib/constants/super-admin-vendor-products";
import type { SuperAdminVendorProduct } from "@/lib/types/super-admin-vendor-products";
import type {
  SuperAdminExperienceFormData,
  SuperAdminGiftFormData,
  SuperAdminProductType,
  SuperAdminVoucherFormData,
} from "@/lib/types/super-admin-product";

export function getSuperAdminProductById(
  vendorId: string,
  productId: string,
): SuperAdminVendorProduct | undefined {
  return getSuperAdminVendorProductById(vendorId, productId) ?? undefined;
}

export function categoryToSuperAdminProductType(
  category: SuperAdminVendorProduct["category"],
): SuperAdminProductType {
  return category;
}

function parseCategoryLabel(label: string) {
  return label.replace(/^Category:\s*/i, "");
}

function defaultPrice(product: SuperAdminVendorProduct) {
  const index = Number(product.id.split("-").pop() ?? "1");
  return String(120 + (index % 8) * 45);
}

export function productToSuperAdminGiftForm(product: SuperAdminVendorProduct): SuperAdminGiftFormData {
  const subtitle = parseCategoryLabel(product.categoryLabel);
  return {
    title: product.name,
    description: `${subtitle}. A curated sanctuary offering crafted for unforgettable moments.`,
    price: defaultPrice(product),
    weight: "1.2",
    length: "40",
    width: "30",
    height: "10",
    materials: SUPER_ADMIN_DEFAULT_GIFT_MATERIALS.map((item) => ({ ...item })),
    selectedColorId: "rose",
    imagePreview: product.image,
  };
}

export function productToSuperAdminExperienceForm(
  product: SuperAdminVendorProduct,
): SuperAdminExperienceFormData {
  const subtitle = parseCategoryLabel(product.categoryLabel);
  return {
    title: product.name,
    atmosphericDescription: `${subtitle}. An immersive experience designed for couples seeking something extraordinary.`,
    pricePerCouple: defaultPrice(product),
    maxCapacity: "10",
    duration: "2 Hours",
    locationSearch: "Love Lock Sanctuary, Downtown",
    inclusions: SUPER_ADMIN_DEFAULT_EXPERIENCE_INCLUSIONS.map((item) => ({ ...item })),
  };
}

export function productToSuperAdminVoucherForm(
  product: SuperAdminVendorProduct,
): SuperAdminVoucherFormData {
  const subtitle = parseCategoryLabel(product.categoryLabel);
  const faceValue = Number(defaultPrice(product));
  return {
    title: product.name,
    description: `${subtitle}. Redeemable across partner venues in the Love Lock network.`,
    faceValue: String(faceValue),
    purchasePrice: String(Math.round(faceValue * 0.85)),
    redemptionRules:
      "Present voucher at checkout. Valid for one redemption per couple. Cannot be combined with other offers.",
    category: "Fine Dining",
    expiryPeriod: "1 Year",
  };
}

export function getInitialSuperAdminFormForProduct(product: SuperAdminVendorProduct) {
  const type = categoryToSuperAdminProductType(product.category);
  if (type === "gift") return { type, data: productToSuperAdminGiftForm(product) };
  if (type === "experience")
    return { type, data: productToSuperAdminExperienceForm(product) };
  return { type, data: productToSuperAdminVoucherForm(product) };
}
