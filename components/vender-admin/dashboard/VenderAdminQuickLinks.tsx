import Link from "next/link";
import { VENDER_ADMIN_QUICK_LINKS } from "@/lib/constants/vender-admin";

function QuickLinkIcon({ type }: { type: string }) {
  const props = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    "aria-hidden": true as const,
  };

  switch (type) {
    case "vendors":
      return (
        <svg {...props}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M19 8v6M22 11h-6" />
        </svg>
      );
    case "products":
      return (
        <svg {...props}>
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        </svg>
      );
    case "orders":
      return (
        <svg {...props}>
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
          <path d="M3 6h18M16 10a4 4 0 0 1-8 0" />
        </svg>
      );
    default:
      return null;
  }
}

export function VenderAdminQuickLinks() {
  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {VENDER_ADMIN_QUICK_LINKS.map((link) => (
        <Link
          key={link.id}
          href={link.href}
          className="rounded-2xl border border-white/10 bg-ll-card p-5 transition-colors hover:bg-ll-card-elevated"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ll-primary/10 text-ll-primary">
            <QuickLinkIcon type={link.icon} />
          </span>
          <h3 className="mt-4 text-base font-semibold text-white">{link.title}</h3>
          <p className="mt-1 text-sm text-ll-text-muted">{link.description}</p>
        </Link>
      ))}
    </section>
  );
}
