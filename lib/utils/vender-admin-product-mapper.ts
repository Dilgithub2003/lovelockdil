import {
  VENDER_ADMIN_DEFAULT_EXPERIENCE_INCLUSIONS,
  VENDER_ADMIN_DEFAULT_GIFT_MATERIALS,
} from "@/lib/constants/vender-admin-product";
import { getVenderAdminVendorProductById } from "@/lib/constants/vender-admin-vendor-products";
import type { VenderAdminVendorProduct } from "@/lib/types/vender-admin-vendor-products";
import type {
  VenderAdminExperienceFormData,
  VenderAdminGiftFormData,
  VenderAdminProductType,
  VenderAdminVoucherFormData,
} from "@/lib/types/vender-admin-product";

export function getVenderAdminProductById(
  vendorId: string,
  productId: string,
): VenderAdminVendorProduct | undefined {
  return getVenderAdminVendorProductById(vendorId, productId) ?? undefined;
}

export function categoryToVenderAdminProductType(
  category: VenderAdminVendorProduct["category"],
): VenderAdminProductType {
  return category;
}

function parseCategoryLabel(label: string) {
  return label.replace(/^Category:\s*/i, "");
}

function defaultPrice(product: VenderAdminVendorProduct) {
  const index = Number(product.id.split("-").pop() ?? "1");
  return String(120 + (index % 8) * 45);
}

export function productToVenderAdminGiftForm(product: VenderAdminVendorProduct): VenderAdminGiftFormData {
  const subtitle = parseCategoryLabel(product.categoryLabel);
  return {
    title: product.name,
    description: `${subtitle}. A curated sanctuary offering crafted for unforgettable moments.`,
    price: defaultPrice(product),
    weight: "1.2",
    length: "40",
    width: "30",
    height: "10",
    materials: VENDER_ADMIN_DEFAULT_GIFT_MATERIALS.map((item) => ({ ...item })),
    selectedColorId: "rose",
    imagePreview: product.image,
  };
}

export function productToVenderAdminExperienceForm(
  product: VenderAdminVendorProduct,
): VenderAdminExperienceFormData {
  const subtitle = parseCategoryLabel(product.categoryLabel);
  return {
    title: product.name,
    atmosphericDescription: `${subtitle}. An immersive experience designed for couples seeking something extraordinary.`,
    pricePerCouple: defaultPrice(product),
    maxCapacity: "10",
    duration: "2 Hours",
    locationSearch: "Love Lock Sanctuary, Downtown",
    inclusions: VENDER_ADMIN_DEFAULT_EXPERIENCE_INCLUSIONS.map((item) => ({ ...item })),
  };
}

export function productToVenderAdminVoucherForm(
  product: VenderAdminVendorProduct,
): VenderAdminVoucherFormData {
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

export function getInitialVenderAdminFormForProduct(product: VenderAdminVendorProduct) {
  const type = categoryToVenderAdminProductType(product.category);
  if (type === "gift") return { type, data: productToVenderAdminGiftForm(product) };
  if (type === "experience")
    return { type, data: productToVenderAdminExperienceForm(product) };
  return { type, data: productToVenderAdminVoucherForm(product) };
}
