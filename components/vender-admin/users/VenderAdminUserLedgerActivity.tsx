import type { VenderAdminLedgerEntry, VenderAdminLedgerIcon } from "@/lib/types/vender-admin-vendors";

type VenderAdminUserLedgerActivityProps = {
  entries: VenderAdminLedgerEntry[];
};

function LedgerIcon({ type }: { type: VenderAdminLedgerIcon }) {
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
    case "diamond":
      return (
        <svg {...props}>
          <path d="M6 3h12l4 7-10 13L2 10z" />
        </svg>
      );
    case "travel":
      return (
        <svg {...props}>
          <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
        </svg>
      );
    case "vault":
      return (
        <svg {...props}>
          <rect width="20" height="14" x="2" y="7" rx="2" />
          <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
          <path d="M12 12v3" />
        </svg>
      );
    default:
      return null;
  }
}

function formatLedgerDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${date}T12:00:00`));
}

function formatLedgerAmount(amount: number) {
  const formatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(Math.abs(amount));

  return amount >= 0 ? `+${formatted}` : `-${formatted}`;
}

function LedgerListIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
    </svg>
  );
}

export function VenderAdminUserLedgerActivity({ entries }: VenderAdminUserLedgerActivityProps) {
  return (
    <section className="rounded-2xl border border-white/10 bg-ll-card p-6">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-ll-primary">
            <LedgerListIcon />
          </span>
          <h2 className="text-lg font-semibold text-white">Recent Ledger Activity</h2>
        </div>
        <button
          type="button"
          className="text-xs font-semibold tracking-widest text-ll-primary uppercase transition-opacity hover:opacity-80"
        >
          View All
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left">
          <thead>
            <tr className="border-b border-white/10 text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
              <th className="pb-4 font-medium">Transaction</th>
              <th className="pb-4 font-medium">Date</th>
              <th className="pb-4 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {entries.map((entry) => (
              <tr key={entry.id} className="transition-colors hover:bg-white/[0.02]">
                <td className="py-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                        entry.icon === "vault"
                          ? "bg-blue-500/15 text-blue-300"
                          : "bg-ll-primary/15 text-ll-primary"
                      }`}
                    >
                      <LedgerIcon type={entry.icon} />
                    </span>
                    <span className="font-medium text-white">{entry.title}</span>
                  </div>
                </td>
                <td className="py-4 text-sm text-ll-text-muted">
                  {formatLedgerDate(entry.date)}
                </td>
                <td className="py-4 text-right text-sm font-semibold text-white">
                  {formatLedgerAmount(entry.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
