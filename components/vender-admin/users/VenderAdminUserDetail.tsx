import Link from "next/link";
import { VenderAdminUserIdentityControl } from "@/components/vender-admin/users/VenderAdminUserIdentityControl";
import { VenderAdminUserLedgerActivity } from "@/components/vender-admin/users/VenderAdminUserLedgerActivity";
import { VenderAdminUserProfileSummary } from "@/components/vender-admin/users/VenderAdminUserProfileSummary";
import { VENDER_ADMIN_ROUTES } from "@/lib/constants/vender-admin-routes";
import type { VenderAdminUserDetail } from "@/lib/types/vender-admin-vendors";

type VenderAdminUserDetailProps = {
  user: VenderAdminUserDetail;
  backHref?: string;
  backLabel?: string;
};

function BackIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function VenderAdminUserDetail({
  user,
  backHref = VENDER_ADMIN_ROUTES.users,
  backLabel = "Manage Sanctuary Member",
}: VenderAdminUserDetailProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <Link
          href={backHref}
          className="inline-flex w-fit items-center gap-2 text-sm font-medium text-ll-text-muted transition-colors hover:text-white"
        >
          <BackIcon />
          {backLabel}
        </Link>
        <h1 className="text-3xl font-semibold text-white md:text-4xl">{user.name}</h1>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(280px,360px)_1fr]">
        <VenderAdminUserProfileSummary user={user} />
        <VenderAdminUserIdentityControl user={user} />
      </div>

      <VenderAdminUserLedgerActivity entries={user.ledger} />
    </div>
  );
}
