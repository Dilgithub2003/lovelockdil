import { SUPER_ADMIN_ORDER_PRODUCT_TYPE_LABELS } from "@/lib/constants/super-admin-orders";
import type { SuperAdminOrderDetail } from "@/lib/types/super-admin-orders";

type SuperAdminOrderIdentifierCardProps = {
  order: SuperAdminOrderDetail;
};

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
}

function TagIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M12 2H2v10l9.29 9.29a1 1 0 0 0 1.41 0l6.58-6.58a1 1 0 0 0 0-1.41L12 2Z" />
      <path d="M7 7h.01" />
    </svg>
  );
}

export function SuperAdminOrderIdentifierCard({ order }: SuperAdminOrderIdentifierCardProps) {
  return (
    <section className="rounded-2xl bg-ll-card p-6">
      <p className="text-[10px] font-medium tracking-widest text-ll-label uppercase">
        Order Identifier
      </p>

      <div className="mt-5 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-[10px] tracking-widest text-ll-nav-muted uppercase">Order ID</p>
            <p className="mt-1 text-sm font-medium text-white">{order.displayId}</p>
          </div>
          <div>
            <p className="text-[10px] tracking-widest text-ll-nav-muted uppercase">Internal Ref</p>
            <p className="mt-1 text-sm font-medium text-white">{order.id}</p>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-ll-card-elevated p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-ll-primary/30 bg-ll-primary/10 px-2.5 py-1 text-[10px] font-semibold tracking-widest text-ll-primary uppercase">
                <TagIcon />
                {SUPER_ADMIN_ORDER_PRODUCT_TYPE_LABELS[order.productType]}
              </span>
              <p className="mt-3 font-medium text-white">{order.productName}</p>
              <p className="mt-1 text-[10px] tracking-widest text-ll-label uppercase">
                {order.sku}
              </p>
            </div>
            <p className="shrink-0 text-lg font-semibold text-ll-primary">
              {formatCurrency(order.amount)}
            </p>
          </div>

          <div className="mt-4 border-t border-white/10 pt-4">
            <p className="text-[10px] tracking-widest text-ll-nav-muted uppercase">Vendor</p>
            <p className="mt-1 text-sm font-medium text-white">{order.vendorName}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
