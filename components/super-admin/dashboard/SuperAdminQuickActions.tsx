import Link from "next/link";
import { SUPER_ADMIN_QUICK_ACTIONS } from "@/lib/constants/super-admin";

function ActionIcon({ type }: { type: string }) {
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
    case "users":
      return (
        <svg {...props}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
        </svg>
      );
    case "logs":
      return (
        <svg {...props}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
        </svg>
      );
    case "posts":
      return (
        <svg {...props}>
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      );
    case "product":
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

export function SuperAdminQuickActions() {
  return (
    <section className="rounded-2xl bg-ll-card p-6">
      <h2 className="mb-6 text-lg font-semibold text-white">Quick Actions</h2>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {SUPER_ADMIN_QUICK_ACTIONS.map((action) => (
          <Link
            key={action.id}
            href={action.href}
            className="flex flex-col items-center gap-3 rounded-2xl bg-ll-card-elevated px-4 py-5 transition-opacity hover:opacity-90"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-ll-input text-ll-primary">
              <ActionIcon type={action.icon} />
            </span>
            <span className="text-center text-xs font-medium text-ll-text-muted">
              {action.label}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
