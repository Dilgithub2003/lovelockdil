import type { OrderDetail } from "@/lib/types/orders";
import { getStatusLabel } from "@/lib/utils/order-mapper";

type OrderCustomerSidebarProps = {
  order: OrderDetail;
};

function MailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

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

export function OrderCustomerSidebar({ order }: OrderCustomerSidebarProps) {
  return (
    <div className="flex flex-col gap-4">
      <section className="rounded-2xl bg-ll-card p-6">
        <p className="text-[10px] font-medium tracking-widest text-ll-label uppercase">
          Customer Information
        </p>

        <div className="mt-5 flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ll-card-elevated text-sm font-semibold text-ll-primary">
            {order.customerInitials}
          </div>
          <div>
            <p className="font-medium text-white">{order.customerName}</p>
            <p className="text-xs text-ll-text-muted">{order.customerMembership}</p>
          </div>
        </div>

        <div className="mt-6 space-y-4 text-sm">
          <div className="flex items-start gap-3 text-ll-text-muted">
            <span className="mt-0.5 text-ll-nav-muted">
              <MailIcon />
            </span>
            <span>{order.customerEmail}</span>
          </div>
          <div className="flex items-start gap-3 text-ll-text-muted">
            <span className="mt-0.5 text-ll-nav-muted">
              <PhoneIcon />
            </span>
            <span>{order.customerPhone}</span>
          </div>
          <div className="flex items-start gap-3 text-ll-text-muted">
            <span className="mt-0.5 shrink-0 text-ll-nav-muted">
              <PinIcon />
            </span>
            <span>
              {order.shippingAddress.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </span>
          </div>
        </div>
      </section>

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
            <p className="text-[10px] tracking-widest text-ll-nav-muted uppercase">
              Order Date
            </p>
            <p className="mt-1 text-sm font-medium text-white">{formatDate(order.date)}</p>
          </div>
          <div>
            <p className="text-[10px] tracking-widest text-ll-nav-muted uppercase">Status</p>
            <span className="mt-1 inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1 text-[10px] font-semibold tracking-widest text-white uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-ll-primary" />
              {getStatusLabel(order.state)}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
