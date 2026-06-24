import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { primaryButtonClassName } from "@/components/ui/Button";
import { SELLER_ROUTES } from "@/lib/constants/seller-routes";

type HeaderProps = {
  actionLabel?: string;
  actionHref?: string;
  children?: ReactNode;
};

export function Header({
  actionLabel = "Already have account",
  actionHref = SELLER_ROUTES.login,
  children,
}: HeaderProps) {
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
        <span className="text-lg font-medium text-white">Love Lock</span>
      </Link>

      {children ?? (
        <Link href={actionHref} className={primaryButtonClassName}>
          {actionLabel}
        </Link>
      )}
    </header>
  );
}
