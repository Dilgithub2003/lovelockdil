import { SuperAdminQuickActions } from "@/components/super-admin/dashboard/SuperAdminQuickActions";
import { SuperAdminRecentActivity } from "@/components/super-admin/dashboard/SuperAdminRecentActivity";
import { SuperAdminStatCards } from "@/components/super-admin/dashboard/SuperAdminStatCards";
import {
  SuperAdminPendingApprovals,
  SuperAdminServerHealth,
} from "@/components/super-admin/dashboard/SuperAdminStatusCards";

export function SuperAdminDashboard() {
  return (
    <div className="flex flex-col gap-6">
      <SuperAdminStatCards />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.4fr_1fr]">
        <SuperAdminRecentActivity />
        <SuperAdminQuickActions />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <SuperAdminServerHealth />
        <SuperAdminPendingApprovals />
      </div>
    </div>
  );
}
