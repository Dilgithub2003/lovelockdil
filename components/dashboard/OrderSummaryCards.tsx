import { ORDER_SUMMARY } from "@/lib/constants/orders";

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function OrderSummaryCards() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <section className="rounded-2xl bg-ll-card p-6">
        <p className="text-xs font-medium tracking-widest text-ll-label uppercase">
          Monthly Volume
        </p>
        <div className="mt-3 flex items-end justify-between gap-4">
          <p className="text-3xl font-semibold text-white">
            {formatCurrency(ORDER_SUMMARY.monthlyVolume)}
          </p>
          <span className="text-sm font-medium text-ll-primary">
            +{ORDER_SUMMARY.monthlyVolumeChange}%
          </span>
        </div>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-ll-input">
          <div
            className="h-full rounded-full bg-ll-primary"
            style={{ width: `${ORDER_SUMMARY.monthlyVolumeProgress}%` }}
          />
        </div>
      </section>

      <section className="rounded-2xl bg-ll-card p-6">
        <p className="text-xs font-medium tracking-widest text-ll-label uppercase">
          Pending Clearance
        </p>
        <div className="mt-3 flex items-end justify-between gap-4">
          <p className="text-3xl font-semibold text-white">
            {formatCurrency(ORDER_SUMMARY.pendingClearance)}
          </p>
          <span className="text-sm text-ll-text-muted">
            {ORDER_SUMMARY.pendingHeld} Held
          </span>
        </div>
        <div className="mt-4 flex h-1.5 overflow-hidden rounded-full bg-ll-input">
          <div
            className="h-full rounded-full bg-ll-primary"
            style={{ width: `${ORDER_SUMMARY.pendingProgress}%` }}
          />
          <div className="h-full flex-1 bg-ll-card-elevated" />
        </div>
      </section>
    </div>
  );
}
