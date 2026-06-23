import type { DashboardProduct, ProductCategory } from "@/lib/types/dashboard";
import type {
  AddExperienceFormData,
  AddGiftFormData,
  AddVoucherFormData,
  ProductType,
} from "@/lib/types/product";
import {
  DEFAULT_EXPERIENCE_INCLUSIONS,
  DEFAULT_GIFT_MATERIALS,
  INITIAL_EXPERIENCE_FORM,
  INITIAL_GIFT_FORM,
  INITIAL_VOUCHER_FORM,
} from "@/lib/constants/product";
import { DASHBOARD_PRODUCTS } from "@/lib/constants/dashboard";

export function getProductById(id: string): DashboardProduct | undefined {
  return DASHBOARD_PRODUCTS.find((product) => product.id === id);
}

export function categoryToProductType(
  category: ProductCategory,
): ProductType {
  if (category === "experiences") return "experience";
  if (category === "vouchers") return "voucher";
  return "gift";
}

export function productToGiftForm(product: DashboardProduct): AddGiftFormData {
  return {
    title: product.name,
    description: `${product.subtitle}. A curated sanctuary offering crafted for unforgettable moments.`,
    price: String(product.price),
    weight: "1.2",
    length: "40",
    width: "30",
    height: "10",
    materials: DEFAULT_GIFT_MATERIALS.map((item) => ({ ...item })),
    selectedColorId: "rose",
    imagePreview: product.image,
  };
}

export function productToExperienceForm(
  product: DashboardProduct,
): AddExperienceFormData {
  return {
    title: product.name,
    atmosphericDescription: `${product.subtitle}. An immersive experience designed for couples seeking something extraordinary.`,
    pricePerCouple: String(product.price),
    maxCapacity: "10",
    duration: "2 Hours",
    locationSearch: "Love Lock Sanctuary, Downtown",
    inclusions: DEFAULT_EXPERIENCE_INCLUSIONS.map((item) => ({ ...item })),
  };
}

export function productToVoucherForm(
  product: DashboardProduct,
): AddVoucherFormData {
  return {
    title: product.name,
    description: `${product.subtitle}. Redeemable across partner venues in the Love Lock network.`,
    faceValue: String(product.price),
    purchasePrice: String(Math.round(product.price * 0.85)),
    redemptionRules:
      "Present voucher at checkout. Valid for one redemption per couple. Cannot be combined with other offers.",
    category: "Fine Dining",
    expiryPeriod: "1 Year",
  };
}

export function getInitialFormForProduct(product: DashboardProduct) {
  const type = categoryToProductType(product.category);
  if (type === "gift") return { type, data: productToGiftForm(product) };
  if (type === "experience")
    return { type, data: productToExperienceForm(product) };
  return { type, data: productToVoucherForm(product) };
}

export { INITIAL_GIFT_FORM, INITIAL_EXPERIENCE_FORM, INITIAL_VOUCHER_FORM };
