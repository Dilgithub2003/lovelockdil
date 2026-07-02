import type { Metadata } from "next";
import { VenderAdminVendorManagement } from "@/components/vender-admin/vendors/VenderAdminVendorManagement";

export const metadata: Metadata = {
  title: "Vendor Management",
  description: "Manage sanctuary vendor accounts and storefront listings.",
};

export default function VenderAdminVendorsPage() {
  return <VenderAdminVendorManagement />;
}
