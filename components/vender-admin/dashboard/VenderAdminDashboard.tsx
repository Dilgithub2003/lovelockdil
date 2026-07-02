import { VenderAdminApprovalQueue } from "@/components/vender-admin/dashboard/VenderAdminApprovalQueue";
import { VenderAdminInsight } from "@/components/vender-admin/dashboard/VenderAdminInsight";
import { VenderAdminQuickLinks } from "@/components/vender-admin/dashboard/VenderAdminQuickLinks";
import { VenderAdminRecentPulse } from "@/components/vender-admin/dashboard/VenderAdminRecentPulse";
import { VenderAdminStatCards } from "@/components/vender-admin/dashboard/VenderAdminStatCards";

export function VenderAdminDashboard() {
  return (
    <div className="flex flex-col gap-6">
      <VenderAdminStatCards />
      <VenderAdminApprovalQueue />
      <VenderAdminQuickLinks />
      <VenderAdminRecentPulse />
    </div>
  );
}
