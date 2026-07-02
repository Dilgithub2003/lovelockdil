import Link from "next/link";
import Image from "next/image";
import { VenderAdminPrimaryButtonClassName } from "@/components/vender-admin/ui/VenderAdminButton";
import { VENDER_ADMIN_ROUTES } from "@/lib/constants/vender-admin-routes";

type VenderAdminHeaderProps = {
  actionLabel?: string;
  actionHref?: string;
};

export function VenderAdminHeader({
  actionLabel = "Seller Portal",
  actionHref = "/seller/login",
}: VenderAdminHeaderProps) {
  return (
    <header className="flex items-center justify-between px-6 py-5 md:px-10 md:py-6">
      <Link href={VENDER_ADMIN_ROUTES.login} className="flex items-center gap-3">
        <Image
          src="/love-lock-logo-.png"
          alt="Love Lock"
          width={40}
          height={40}
          priority
        />
        <span className="text-lg font-medium text-white">Love Lock Vendor Admin</span>
      </Link>

      <Link href={actionHref} className={VenderAdminPrimaryButtonClassName}>
        {actionLabel}
      </Link>
    </header>
  );
}
