import { VENDER_ADMIN_STATS } from "@/lib/constants/vender-admin";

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
    case "vendors":
      return (
        <svg {...props}>
          <path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z" />
          <path d="M3 9 12 3l9 6" />
        </svg>
      );
    case "shield":
      return (
        <svg {...props}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "clipboard":
      return (
        <svg {...props}>
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
          <rect width="8" height="4" x="8" y="2" rx="1" />
          <path d="m9 14 2 2 4-4" />
        </svg>
      );
    default:
      return null;
  }
}

function TrendIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="m3 17 6-6 4 4 8-8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 7h7v7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" strokeLinecap="round" />
    </svg>
  );
}

export function VenderAdminStatCards() {
  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {VENDER_ADMIN_STATS.map((stat) => {
        const highlighted = "highlighted" in stat && stat.highlighted;

        return (
          <article
            key={stat.id}
            className={`rounded-2xl p-5 ${
              highlighted
                ? "bg-gradient-to-br from-ll-primary via-ll-primary to-pink-600 text-ll-bg"
                : "border border-white/10 bg-ll-card"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <span className={highlighted ? "text-ll-bg/80" : "text-ll-primary"}>
                <StatIcon type={stat.icon} />
              </span>
            </div>
            <p
              className={`mt-4 text-xs font-medium tracking-widest uppercase ${
                highlighted ? "text-ll-bg/80" : "text-ll-label"
              }`}
            >
              {stat.label}
            </p>
            <p className={`mt-2 text-3xl font-semibold ${highlighted ? "text-ll-bg" : "text-white"}`}>
              {stat.value}
            </p>
            <p
              className={`mt-2 flex items-center gap-1.5 text-xs ${
                highlighted ? "text-ll-bg/90" : "text-ll-text-muted"
              }`}
            >
              {"trend" in stat && stat.trend ? <TrendIcon /> : null}
              {"verified" in stat && stat.verified ? <CheckIcon /> : null}
              {highlighted ? <ClockIcon /> : null}
              {stat.sublabel}
            </p>
          </article>
        );
      })}
    </section>
  );
}
