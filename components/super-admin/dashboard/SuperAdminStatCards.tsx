import { SUPER_ADMIN_STATS } from "@/lib/constants/super-admin";

function StatIcon({ type }: { type: string }) {
  const props = {
    width: 20,
    height: 20,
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
        </svg>
      );
    case "vendors":
      return (
        <svg {...props}>
          <path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z" />
          <path d="M3 9 12 3l9 6" />
        </svg>
      );
    case "transactions":
      return (
        <svg {...props}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
        </svg>
      );
    case "wallet":
      return (
        <svg {...props}>
          <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
        </svg>
      );
    default:
      return null;
  }
}

export function SuperAdminStatCards() {
  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {SUPER_ADMIN_STATS.map((stat) => {
        const highlighted = "highlighted" in stat && stat.highlighted;

        return (
          <article
            key={stat.id}
            className={`rounded-2xl p-5 ${
              highlighted
                ? "bg-gradient-to-br from-ll-primary via-ll-primary to-pink-600 text-ll-bg"
                : "bg-ll-card"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <span className={highlighted ? "text-ll-bg/80" : "text-ll-nav-muted"}>
                <StatIcon type={stat.icon} />
              </span>
              {"change" in stat && stat.change ? (
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                    highlighted
                      ? "bg-ll-bg/20 text-ll-bg"
                      : "bg-ll-primary/15 text-ll-primary"
                  }`}
                >
                  {stat.change}
                </span>
              ) : null}
            </div>
            <p
              className={`mt-4 text-xs font-medium tracking-widest uppercase ${
                highlighted ? "text-ll-bg/80" : "text-ll-label"
              }`}
            >
              {stat.label}
            </p>
            <p
              className={`mt-2 text-3xl font-semibold ${
                highlighted ? "text-ll-bg" : "text-white"
              }`}
            >
              {stat.value}
            </p>
          </article>
        );
      })}
    </section>
  );
}
