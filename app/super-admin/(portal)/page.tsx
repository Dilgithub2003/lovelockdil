import type { Metadata } from "next";
import { SuperAdminDashboard } from "@/components/super-admin/dashboard/SuperAdminDashboard";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Love Lock Super Admin Sanctuary dashboard.",
};

export default function SuperAdminHomePage() {
  return <SuperAdminDashboard />;
}
