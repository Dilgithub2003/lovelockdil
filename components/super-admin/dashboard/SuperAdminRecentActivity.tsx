import { SUPER_ADMIN_ACTIVITIES } from "@/lib/constants/super-admin";

function ActivityIcon({ type }: { type: string }) {
  const props = {
    width: 16,
    height: 16,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    "aria-hidden": true as const,
  };

  switch (type) {
    case "user":
      return (
        <svg {...props}>
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      );
    case "vendor":
      return (
        <svg {...props}>
          <path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z" />
        </svg>
      );
    case "transaction":
      return (
        <svg {...props}>
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
          <line x1="4" x2="4" y1="22" y2="15" />
        </svg>
      );
  }
}

export function SuperAdminRecentActivity() {
  return (
    <section className="rounded-2xl bg-ll-card p-6">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="text-lg font-semibold text-white">Recent Activity</h2>
        <button
          type="button"
          className="text-xs font-semibold tracking-widest text-ll-primary uppercase transition-opacity hover:opacity-80"
        >
          View All
        </button>
      </div>

      <div className="divide-y divide-white/10">
        {SUPER_ADMIN_ACTIVITIES.map((activity) => (
          <div
            key={activity.id}
            className="flex items-start gap-4 py-4 first:pt-0 last:pb-0"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ll-card-elevated text-ll-primary">
              <ActivityIcon type={activity.icon} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-medium text-white">{activity.title}</p>
              <p className="mt-0.5 text-sm text-ll-text-muted">{activity.description}</p>
            </div>
            <p className="shrink-0 text-xs text-ll-nav-muted">{activity.time}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
