import type { VenderAdminVendorProductCategory } from "@/lib/types/vender-admin-vendor-products";

export type VenderAdminProductCategoryFilter = "all" | VenderAdminVendorProductCategory;

export type VenderAdminProductPublishedFilter =
  | "all"
  | "yesterday"
  | "week"
  | "month"
  | "three_months";

export type VenderAdminCatalogProduct = {
  id: string;
  vendorId: string;
  vendorName: string;
  name: string;
  categoryLabel: string;
  category: VenderAdminVendorProductCategory;
  status: "visible" | "hidden";
  publishedAt: string;
  image: string;
};
