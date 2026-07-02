import type { Metadata } from "next";
import { VenderAdminDashboard } from "@/components/vender-admin/dashboard/VenderAdminDashboard";

export const metadata: Metadata = {
  title: "Vendor Admin Dashboard",
  description: "Love Lock vendor admin sanctuary dashboard.",
};

export default function VenderAdminDashboardPage() {
  return <VenderAdminDashboard />;
}
