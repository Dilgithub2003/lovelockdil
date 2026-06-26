"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  SUPER_ADMIN_NAV,
  SUPER_ADMIN_USER,
} from "@/lib/constants/super-admin";
import { SUPER_ADMIN_ROUTES } from "@/lib/constants/super-admin-routes";

function NavIcon({ type }: { type: string }) {
  const props = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    "aria-hidden": true as const,
  };

  switch (type) {
    case "users":
      return (
        <svg {...props}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "transactions":
      return (
        <svg {...props}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
        </svg>
      );
    case "vendors":
      return (
        <svg {...props}>
          <path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z" />
          <path d="M3 9 12 3l9 6" />
        </svg>
      );
    case "product":
      return (
        <svg {...props}>
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        </svg>
      );
    case "social":
      return (
        <svg {...props}>
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      );
    case "home":
      return (
        <svg {...props}>
          <rect width="7" height="9" x="3" y="3" rx="1" />
          <rect width="7" height="5" x="14" y="3" rx="1" />
          <rect width="7" height="9" x="14" y="12" rx="1" />
          <rect width="7" height="5" x="3" y="16" rx="1" />
        </svg>
      );
    case "settings":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="3" />
          <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
        </svg>
      );
    default:
      return null;
  }
}

export function SuperAdminSidebar() {
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === SUPER_ADMIN_ROUTES.home) {
      return pathname === SUPER_ADMIN_ROUTES.home;
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-white/10 bg-ll-card px-4 py-6">
      <Link href={SUPER_ADMIN_ROUTES.home} className="mb-8 px-3">
        <p className="text-xl font-bold tracking-wide text-ll-primary">LOVELOCK</p>
        <p className="mt-1 text-[10px] font-medium tracking-[0.2em] text-ll-text-muted uppercase">
          Super Admin Sanctuary
        </p>
      </Link>

      <nav className="flex flex-1 flex-col gap-1">
        {SUPER_ADMIN_NAV.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.id}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors ${
                active
                  ? "bg-ll-card-elevated text-white"
                  : "text-ll-nav-muted hover:bg-white/5 hover:text-white"
              }`}
            >
              <span className={active ? "text-ll-primary" : "text-ll-nav-muted"}>
                <NavIcon type={item.icon} />
              </span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-6 rounded-2xl bg-ll-card-elevated p-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-ll-input text-sm font-semibold text-ll-primary">
              {SUPER_ADMIN_USER.initials}
            </div>
            <span className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-ll-card-elevated bg-ll-primary" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-white">
              {SUPER_ADMIN_USER.name}
            </p>
            <p className="text-xs text-ll-text-muted">{SUPER_ADMIN_USER.role}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
