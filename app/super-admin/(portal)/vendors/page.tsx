import type { Metadata } from "next";
import { VendorManagement } from "@/components/super-admin/vendors/VendorManagement";

export const metadata: Metadata = {
  title: "Vendor Management",
  description: "Manage sanctuary vendor accounts and storefront listings.",
};

export default function SuperAdminVendorsPage() {
  return <VendorManagement />;
}
