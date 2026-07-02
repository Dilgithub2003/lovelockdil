import Link from "next/link";
import { VenderAdminCreateMemberForm } from "@/components/vender-admin/users/VenderAdminCreateMemberForm";
import { VENDER_ADMIN_ROUTES } from "@/lib/constants/vender-admin-routes";
import type { VenderAdminUserRole } from "@/lib/types/vender-admin-vendors";

type VenderAdminCreateMemberProps = {
  backHref?: string;
  backLabel?: string;
  title?: string;
  defaultRole?: VenderAdminUserRole;
  redirectTo?: string;
};

function BackIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function VenderAdminCreateMember({
  backHref = VENDER_ADMIN_ROUTES.vendors,
  backLabel = "Vendor Management",
  title = "Add New Vendor",
  defaultRole = "vendor",
  redirectTo = VENDER_ADMIN_ROUTES.vendors,
}: VenderAdminCreateMemberProps) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      <div className="flex flex-col gap-4">
        <Link
          href={backHref}
          className="inline-flex w-fit items-center gap-2 text-sm font-medium text-ll-text-muted transition-colors hover:text-white"
        >
          <BackIcon />
          {backLabel}
        </Link>
        <h1 className="text-3xl font-semibold text-white md:text-4xl">{title}</h1>
      </div>

      <VenderAdminCreateMemberForm defaultRole={defaultRole} redirectTo={redirectTo} />
    </div>
  );
}
