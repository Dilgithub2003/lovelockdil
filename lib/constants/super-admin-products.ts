import { SUPER_ADMIN_SANCTUARY_USERS_ALL } from "@/lib/constants/super-admin-users";
import {
  getSuperAdminVendorAccount,
  getSuperAdminVendorProducts,
} from "@/lib/constants/super-admin-vendor-products";
import type {
  SuperAdminProductCategoryFilter,
  SuperAdminProductPublishedFilter,
} from "@/lib/types/super-admin-products";
import type { SuperAdminCatalogProduct } from "@/lib/types/super-admin-products";
import type { SuperAdminVendorProductCategory } from "@/lib/types/super-admin-vendor-products";

export const SUPER_ADMIN_PRODUCTS_PAGE_SIZE = 10;

export const SUPER_ADMIN_PRODUCT_REFERENCE_DATE = "2026-06-22";

export const SUPER_ADMIN_PRODUCT_CATEGORY_FILTERS: {
  id: SuperAdminProductCategoryFilter;
  label: string;
}[] = [
  { id: "all", label: "All Categories" },
  { id: "gift", label: "Gifts" },
  { id: "experience", label: "Experiences" },
  { id: "voucher", label: "Vouchers" },
];

export const SUPER_ADMIN_PRODUCT_PUBLISHED_FILTERS: {
  id: SuperAdminProductPublishedFilter;
  label: string;
}[] = [
  { id: "all", label: "All Time" },
  { id: "yesterday", label: "Yesterday" },
  { id: "week", label: "Last Week" },
  { id: "month", label: "Last Month" },
  { id: "three_months", label: "Last 3 Months" },
];

export const SUPER_ADMIN_PRODUCT_CATEGORY_LABELS = {
  gift: "GIFT",
  experience: "EXPERIENCE",
  voucher: "VOUCHER",
} as const;

const CATEGORIES: SuperAdminVendorProductCategory[] = ["gift", "experience", "voucher"];

function publishedAtForIndex(index: number) {
  const daysAgo = [0, 1, 1, 3, 6, 12, 18, 28, 55, 75, 88][index % 11];
  const date = new Date(`${SUPER_ADMIN_PRODUCT_REFERENCE_DATE}T12:00:00`);
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString().slice(0, 10);
}

function buildSuperAdminCatalogProducts(): SuperAdminCatalogProduct[] {
  const vendors = SUPER_ADMIN_SANCTUARY_USERS_ALL.filter((user) => user.role === "vendor");
  const products: SuperAdminCatalogProduct[] = [];
  let index = 0;

  for (const vendor of vendors) {
    const account = getSuperAdminVendorAccount(vendor.id);
    const vendorName = account?.storefrontName ?? vendor.name;

    for (const category of CATEGORIES) {
      const vendorProducts = getSuperAdminVendorProducts(vendor.id, category);

      for (const product of vendorProducts) {
        products.push({
          id: product.id,
          vendorId: product.vendorId,
          vendorName,
          name: product.name,
          categoryLabel: product.categoryLabel,
          category: product.category,
          status: product.status,
          publishedAt: publishedAtForIndex(index),
          image: product.image,
        });
        index += 1;
      }
    }
  }

  return products.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

export const SUPER_ADMIN_CATALOG_PRODUCTS = buildSuperAdminCatalogProducts();

export function isWithinPublishedWindow(
  publishedAt: string,
  filter: SuperAdminProductPublishedFilter,
) {
  if (filter === "all") return true;

  const productDate = new Date(`${publishedAt}T12:00:00`);
  const reference = new Date(`${SUPER_ADMIN_PRODUCT_REFERENCE_DATE}T12:00:00`);

  const days =
    filter === "yesterday"
      ? 1
      : filter === "week"
        ? 7
        : filter === "month"
          ? 30
          : 90;

  const cutoff = new Date(reference);
  cutoff.setDate(cutoff.getDate() - days);

  if (filter === "yesterday") {
    const yesterday = new Date(reference);
    yesterday.setDate(yesterday.getDate() - 1);
    return (
      productDate.toDateString() === yesterday.toDateString() ||
      productDate.toDateString() === reference.toDateString()
    );
  }

  return productDate >= cutoff && productDate <= reference;
}
