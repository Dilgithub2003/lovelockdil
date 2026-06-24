import Link from "next/link";
import Image from "next/image";

const footerLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Admin Agreement", href: "/super-admin/agreement" },
  { label: "Contact Support", href: "/support" },
] as const;

export function SuperAdminFooter() {
  return (
    <footer className="mt-auto border-t border-white/10 px-6 py-6 md:px-10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 md:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          className="flex items-center justify-center gap-2 md:justify-self-start"
        >
          <Image
            src="/love-lock-logo-.png"
            alt="Love Lock"
            width={24}
            height={24}
          />
          <span className="text-sm font-medium text-ll-primary">Love Lock</span>
        </Link>

        <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 justify-self-center md:flex-nowrap md:gap-x-5 lg:gap-x-6">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs font-medium tracking-wide whitespace-nowrap text-white uppercase transition-opacity hover:opacity-80"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <p className="text-center text-xs whitespace-nowrap text-ll-text-muted md:justify-self-end md:text-right">
          © 2026 LoveLock. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
