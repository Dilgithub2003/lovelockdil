import {
  VENDER_ADMIN_LATEST_ORDERS,
  VENDER_ADMIN_NEW_REGISTRATIONS,
} from "@/lib/constants/vender-admin";

function UserPlusIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M19 8v6M22 11h-6" />
    </svg>
  );
}

function BanknoteIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect width="20" height="12" x="2" y="6" rx="2" />
      <circle cx="12" cy="12" r="2" />
      <path d="M6 12h.01M18 12h.01" />
    </svg>
  );
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
}

export function VenderAdminRecentPulse() {
  return (
    <section className="rounded-2xl border border-white/10 bg-ll-card p-6">
      <h2 className="text-lg font-semibold text-white">Recent Pulse</h2>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div>
          <p className="text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
            New Registrations
          </p>
          <div className="mt-4 space-y-4">
            {VENDER_ADMIN_NEW_REGISTRATIONS.map((item) => (
              <div key={item.id} className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ll-primary/10 text-ll-primary">
                  <UserPlusIcon />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium text-white">{item.name}</p>
                      <p className="text-sm text-ll-text-muted">{item.description}</p>
                    </div>
                    <span className="shrink-0 text-xs text-ll-nav-muted">{item.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
            Latest Orders
          </p>
          <div className="mt-4 space-y-4">
            {VENDER_ADMIN_LATEST_ORDERS.map((order) => (
              <div key={order.id} className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ll-primary/10 text-ll-primary">
                  <BanknoteIcon />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium text-white">#{order.id}</p>
                      <p className="text-sm text-ll-text-muted">by {order.customer}</p>
                    </div>
                    <span className="shrink-0 text-sm font-semibold text-white">
                      {formatCurrency(order.amount)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
