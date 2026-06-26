import type { SuperAdminVendorProductCategory } from "@/lib/types/super-admin-vendor-products";

export type SuperAdminProductCategoryFilter = "all" | SuperAdminVendorProductCategory;

export type SuperAdminProductPublishedFilter =
  | "all"
  | "yesterday"
  | "week"
  | "month"
  | "three_months";

export type SuperAdminCatalogProduct = {
  id: string;
  vendorId: string;
  vendorName: string;
  name: string;
  categoryLabel: string;
  category: SuperAdminVendorProductCategory;
  status: "visible" | "hidden";
  publishedAt: string;
  image: string;
};
