import Link from "next/link";
import Image from "next/image";
import { SuperAdminPrimaryButtonClassName } from "@/components/super-admin/ui/SuperAdminButton";

type SuperAdminHeaderProps = {
  actionLabel?: string;
  actionHref?: string;
};

export function SuperAdminHeader({
  actionLabel = "Seller Portal",
  actionHref = "/seller/login",
}: SuperAdminHeaderProps) {
  return (
    <header className="flex items-center justify-between px-6 py-5 md:px-10 md:py-6">
      <Link href="/" className="flex items-center gap-3">
        <Image
          src="/love-lock-logo-.png"
          alt="Love Lock"
          width={40}
          height={40}
          priority
        />
        <span className="text-lg font-medium text-white">Love Lock Admin</span>
      </Link>

      <Link href={actionHref} className={SuperAdminPrimaryButtonClassName}>
        {actionLabel}
      </Link>
    </header>
  );
}
