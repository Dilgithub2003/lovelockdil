import { VAULT_BALANCE } from "@/lib/constants/transactions";

function formatCurrency(amount: number, signed = false) {
  const formatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.abs(amount));

  if (signed && amount > 0) return `+${formatted}`;
  return formatted;
}

export function VaultSummaryCards() {
  const { milestone } = VAULT_BALANCE;

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <section className="rounded-2xl bg-ll-card p-6">
        <p className="text-xs font-medium tracking-widest text-ll-label uppercase">
          This Month&apos;s Growth
        </p>
        <div className="mt-3 flex items-end justify-between gap-4">
          <p className="text-3xl font-semibold text-white">
            {formatCurrency(VAULT_BALANCE.monthlyGrowth, true)}
          </p>
          <span className="text-sm font-medium text-ll-primary">
            +{VAULT_BALANCE.monthlyGrowthPercent}%
          </span>
        </div>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-ll-input">
          <div
            className="h-full rounded-full bg-ll-primary"
            style={{ width: `${VAULT_BALANCE.monthlyGrowthPercent * 5}%` }}
          />
        </div>
      </section>

      <section className="rounded-2xl bg-ll-card p-6">
        <p className="text-xs font-medium tracking-widest text-ll-label uppercase">
          Vault Security
        </p>
        <div className="mt-3 flex items-end justify-between gap-4">
          <p className="text-3xl font-semibold text-white">
            {VAULT_BALANCE.securityStatus}
          </p>
        </div>
        <p className="mt-4 text-sm text-ll-text-muted">{VAULT_BALANCE.securityNote}</p>
      </section>

      <section className="rounded-2xl bg-ll-card p-6">
        <p className="text-xs font-medium tracking-widest text-ll-label uppercase">
          Next Milestone: {milestone.label}
        </p>
        <div className="mt-3 flex items-end justify-between gap-4">
          <p className="text-3xl font-semibold text-white">
            {formatCurrency(milestone.current)}
          </p>
          <span className="text-sm font-medium text-ll-primary">{milestone.percent}%</span>
        </div>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-ll-input">
          <div
            className="h-full rounded-full bg-ll-primary"
            style={{ width: `${milestone.percent}%` }}
          />
        </div>
      </section>
    </div>
  );
}
