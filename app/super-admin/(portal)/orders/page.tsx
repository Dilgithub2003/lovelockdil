import type { Metadata } from "next";
import { SuperAdminOrderManagement } from "@/components/super-admin/orders/SuperAdminOrderManagement";

export const metadata: Metadata = {
  title: "Orders",
  description: "Manage and track sanctuary orders across all vendors.",
};

export default function SuperAdminOrdersPage() {
  return <SuperAdminOrderManagement />;
}
