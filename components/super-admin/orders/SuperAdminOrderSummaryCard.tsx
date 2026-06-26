import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SUPER_ADMIN_ORDER_PRODUCT_TYPE_LABELS } from "@/lib/constants/super-admin-orders";
import type { SuperAdminOrderDetail } from "@/lib/types/super-admin-orders";

type SuperAdminOrderSummaryCardProps = {
  order: SuperAdminOrderDetail;
};

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
      <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SuperAdminOrderSummaryCard({ order }: SuperAdminOrderSummaryCardProps) {
  return (
    <section className="rounded-2xl bg-ll-card-elevated p-6 md:p-8">
      <p className="text-[10px] font-medium tracking-widest text-ll-label uppercase">
        Order Summary
      </p>

      <div className="mt-6 rounded-2xl bg-ll-card p-5">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
          <div className="relative h-36 w-full shrink-0 overflow-hidden rounded-xl bg-ll-input sm:h-32 sm:w-32">
            <Image
              src={order.productImage}
              alt={order.productName}
              fill
              className="object-cover"
              sizes="128px"
            />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <span className="text-[10px] font-semibold tracking-widest text-ll-primary uppercase">
                  {SUPER_ADMIN_ORDER_PRODUCT_TYPE_LABELS[order.productType]}
                </span>
                <h2 className="mt-1 text-lg font-semibold text-white">{order.productName}</h2>
                <p className="mt-1 text-xs tracking-widest text-ll-label uppercase">
                  {order.sku}
                </p>
              </div>
              <p className="text-2xl font-semibold text-ll-primary">
                {formatCurrency(order.subtotal)}
              </p>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-4 border-t border-white/10 pt-5">
              {order.specs.map((spec) => (
                <div key={spec.label}>
                  <p className="text-[10px] tracking-widest text-ll-nav-muted uppercase">
                    {spec.label}
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">{spec.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-start gap-2 text-xs text-ll-text-muted">
              <span className="mt-0.5 text-ll-primary">
                <CheckIcon />
              </span>
              <p>{order.productNote}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-3 border-t border-white/10 pt-6 text-sm">
        <div className="flex items-center justify-between text-ll-text-muted">
          <span>Subtotal</span>
          <span className="text-white">{formatCurrency(order.subtotal)}</span>
        </div>
        <div className="flex items-center justify-between text-ll-text-muted">
          <span>Shipping (Concierge)</span>
          <span className={order.shipping === "free" ? "text-ll-primary" : "text-white"}>
            {order.shipping === "free" ? "FREE" : formatCurrency(order.shipping)}
          </span>
        </div>
        <div className="flex items-center justify-between text-ll-text-muted">
          <span>Tax (VAT 8%)</span>
          <span className="text-white">{formatCurrency(order.tax)}</span>
        </div>
        <div className="flex items-center justify-between pt-2">
          <span className="text-sm font-medium text-white">Total Amount</span>
          <span className="text-3xl font-semibold text-white">
            {formatCurrency(order.total)}
          </span>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full bg-ll-card px-6 py-3 text-sm font-semibold tracking-wide text-ll-text-muted uppercase transition-opacity hover:opacity-90"
        >
          Download PDF Report
        </button>
        <Button type="button" className="normal-case tracking-normal">
          Mark for Dispatch
        </Button>
      </div>
    </section>
  );
}
