import type { Metadata } from "next";
import { VenderAdminProductManagement } from "@/components/vender-admin/product-management/VenderAdminProductManagement";

export const metadata: Metadata = {
  title: "Product Management",
  description: "Manage sanctuary marketplace products across all vendors.",
};

export default function VenderAdminProductsPage() {
  return <VenderAdminProductManagement />;
}
