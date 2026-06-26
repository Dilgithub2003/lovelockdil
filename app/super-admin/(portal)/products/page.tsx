import type { Metadata } from "next";
import { ProductManagement } from "@/components/super-admin/product-management/ProductManagement";

export const metadata: Metadata = {
  title: "Product Management",
  description: "Manage sanctuary marketplace products across all vendors.",
};

export default function SuperAdminProductsPage() {
  return <ProductManagement />;
}
