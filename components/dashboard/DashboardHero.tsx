import Link from "next/link";
import { REVENUE_INSIGHT } from "@/lib/constants/dashboard";
import { SELLER_ROUTES } from "@/lib/constants/seller-routes";
import { primaryButtonClassName } from "@/components/ui/Button";

function PlusIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
      <path d="M12 5v14M5 12h14" strokeLinecap="round" />
    </svg>
  );
}

export function DashboardHero() {
  const formattedRevenue = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(REVENUE_INSIGHT.amount);

  return (
    <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <div className="flex flex-col rounded-2xl bg-ll-card p-6 md:p-8">
        <h2 className="text-2xl font-semibold text-white md:text-3xl">Add new product</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={SELLER_ROUTES.productsNew} className={`${primaryButtonClassName} gap-2`}>
            <PlusIcon />
            Add New Product
          </Link>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full bg-ll-card-elevated px-6 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            View Drafts
          </button>
        </div>
      </div>

      <div className="flex  flex-col justify-between rounded-2xl bg-ll-revenue p-6 md:p-8">
        <div>
          <p className="text-xs font-medium tracking-widest text-white/80 uppercase">Revenue Insight</p>
          <p className="mt-3 text-3xl font-semibold text-white md:text-4xl">{formattedRevenue}</p>
          <p className="mt-1 text-sm text-ll-text-muted">{REVENUE_INSIGHT.label}</p>
        </div>
      </div>
    </section>
  );
}
