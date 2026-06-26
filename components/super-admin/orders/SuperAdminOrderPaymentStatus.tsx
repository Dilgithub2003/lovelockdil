import type { SuperAdminOrderDetail } from "@/lib/types/super-admin-orders";
import { getSuperAdminOrderStatusLabel } from "@/lib/utils/super-admin-order-mapper";

type SuperAdminOrderPaymentStatusProps = {
  order: SuperAdminOrderDetail;
};

function HeartIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${date}T12:00:00`));
}

export function SuperAdminOrderPaymentStatus({ order }: SuperAdminOrderPaymentStatusProps) {
  return (
    <section className="rounded-2xl bg-ll-card p-6">
      <p className="text-[10px] font-medium tracking-widest text-ll-label uppercase">
        Payment &amp; Status
      </p>

      <div className="mt-5 grid grid-cols-2 gap-4">
        <div>
          <p className="text-[10px] tracking-widest text-ll-nav-muted uppercase">
            Payment Method
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-white">
            <span className="text-ll-primary">
              <HeartIcon />
            </span>
            {order.paymentMethod}
          </p>
        </div>
        <div>
          <p className="text-[10px] tracking-widest text-ll-nav-muted uppercase">
            Transaction ID
          </p>
          <p className="mt-1 text-sm font-medium text-white">{order.transactionId}</p>
        </div>
        <div>
          <p className="text-[10px] tracking-widest text-ll-nav-muted uppercase">Order Date</p>
          <p className="mt-1 text-sm font-medium text-white">{formatDate(order.date)}</p>
        </div>
        <div>
          <p className="text-[10px] tracking-widest text-ll-nav-muted uppercase">Status</p>
          <span className="mt-1 inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1 text-[10px] font-semibold tracking-widest text-white uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-ll-primary" />
            {getSuperAdminOrderStatusLabel(order.state)}
          </span>
        </div>
      </div>
    </section>
  );
}
