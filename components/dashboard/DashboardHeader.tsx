"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DASHBOARD_NAV, DASHBOARD_USER } from "@/lib/constants/dashboard";
import { SELLER_ROUTES } from "@/lib/constants/seller-routes";

function BellIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" strokeLinecap="round" />
    </svg>
  );
}

export function DashboardHeader() {
  const pathname = usePathname();

  return (
    <header className="border-b border-white/10 px-6 py-4 md:px-10">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6">
        <Link href={SELLER_ROUTES.home} className="flex shrink-0 items-center gap-3">
          <Image
            src="/love-lock-logo-.png"
            alt="Love Lock"
            width={40}
            height={40}
            priority
          />
          <span className="text-xl font-semibold text-ll-primary md:text-2xl">
            Love Lock seller
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {DASHBOARD_NAV.map((item) => {
            let isActive = pathname === item.href;
            if (item.href === SELLER_ROUTES.home) {
              isActive =
                pathname === SELLER_ROUTES.home ||
                pathname.startsWith("/seller/products") ||
                pathname.startsWith("/seller/profile");
            } else if (item.href === SELLER_ROUTES.sales) {
              isActive =
                pathname === SELLER_ROUTES.sales ||
                pathname.startsWith("/seller/sales/");
            } else if (item.href === SELLER_ROUTES.transactions) {
              isActive =
                pathname === SELLER_ROUTES.transactions ||
                pathname.startsWith("/seller/transactions/");
            }
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium tracking-wide uppercase transition-opacity hover:opacity-80 ${
                  isActive ? "text-white" : "text-ll-nav-muted"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4 md:gap-5">
          <button type="button" className="text-ll-nav-muted transition-colors hover:text-white" aria-label="Notifications">
            <BellIcon />
          </button>
          <button type="button" className="text-ll-nav-muted transition-colors hover:text-white" aria-label="Settings">
            <SettingsIcon />
          </button>
          <Link href={SELLER_ROUTES.profile} className="flex items-center gap-3 transition-opacity hover:opacity-90">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium text-white">{DASHBOARD_USER.name}</p>
              <p className="text-[10px] tracking-widest text-ll-nav-muted uppercase">{DASHBOARD_USER.role}</p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-ll-primary/40 bg-ll-card-elevated text-sm font-semibold text-ll-primary">
              {DASHBOARD_USER.initials}
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
}
