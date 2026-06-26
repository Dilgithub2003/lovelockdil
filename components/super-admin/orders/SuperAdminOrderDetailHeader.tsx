import Link from "next/link";
import { SUPER_ADMIN_ROUTES } from "@/lib/constants/super-admin-routes";

type SuperAdminOrderDetailHeaderProps = {
  displayId: string;
};

function BackIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SuperAdminOrderDetailHeader({ displayId }: SuperAdminOrderDetailHeaderProps) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex items-start gap-4">
        <Link
          href={SUPER_ADMIN_ROUTES.orders}
          className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ll-card text-ll-nav-muted transition-colors hover:text-white"
          aria-label="Back to orders"
        >
          <BackIcon />
        </Link>
        <div>
          <p className="text-[10px] font-medium tracking-[0.2em] text-ll-primary uppercase">
            Admin <span className="text-ll-nav-muted">›</span> Order Detail
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-white md:text-3xl">Sale Details</h1>
          <p className="mt-1 text-xs tracking-widest text-ll-text-muted uppercase">
            Order ID: {displayId}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full border border-white/20 bg-ll-card px-5 py-2.5 text-sm font-semibold tracking-wide text-white uppercase transition-opacity hover:opacity-90"
        >
          Print Invoice
        </button>
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full border border-white/20 bg-ll-card px-5 py-2.5 text-sm font-semibold tracking-wide text-white uppercase transition-opacity hover:opacity-90"
        >
          Refund
        </button>
      </div>
    </div>
  );
}
