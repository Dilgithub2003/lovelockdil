import Link from "next/link";
import { UserIdentityControl } from "@/components/super-admin/users/UserIdentityControl";
import { UserLedgerActivity } from "@/components/super-admin/users/UserLedgerActivity";
import { UserProfileSummary } from "@/components/super-admin/users/UserProfileSummary";
import { SUPER_ADMIN_ROUTES } from "@/lib/constants/super-admin-routes";
import type { SuperAdminUserDetail } from "@/lib/types/super-admin-users";

type UserDetailProps = {
  user: SuperAdminUserDetail;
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

export function UserDetail({
  user,
  backHref = SUPER_ADMIN_ROUTES.users,
  backLabel = "Manage Sanctuary Member",
}: UserDetailProps) {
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
        <UserProfileSummary user={user} />
        <UserIdentityControl user={user} />
      </div>

      <UserLedgerActivity entries={user.ledger} />
    </div>
  );
}
