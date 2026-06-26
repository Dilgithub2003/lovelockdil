import type { SuperAdminOrderDetail } from "@/lib/types/super-admin-orders";

type SuperAdminOrderCustomerProfileProps = {
  order: SuperAdminOrderDetail;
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

export function SuperAdminOrderCustomerProfile({ order }: SuperAdminOrderCustomerProfileProps) {
  return (
    <section className="rounded-2xl bg-ll-card p-6">
      <p className="text-[10px] font-medium tracking-widest text-ll-label uppercase">
        Customer Profile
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
  );
}
