import Link from "next/link";
import { DASHBOARD_ACTIVITIES } from "@/lib/constants/dashboard";
import { SELLER_ROUTES } from "@/lib/constants/seller-routes";

function CartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function RecentActivity() {
  return (
    <section className="rounded-2xl bg-ll-card p-6 md:p-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="text-xl font-semibold text-white">Recent Activity</h2>
        <Link href={SELLER_ROUTES.sales} className="text-xs font-medium tracking-wide text-ll-primary uppercase transition-opacity hover:opacity-80">
          View History
        </Link>
      </div>

      <div className="divide-y divide-white/10">
        {DASHBOARD_ACTIVITIES.map((activity) => (
          <div key={activity.id} className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ll-primary/20 text-ll-primary">
                {activity.type === "order" ? <CartIcon /> : <StarIcon />}
              </div>
              <div>
                <p className="font-medium text-white">{activity.title}</p>
                <p className="mt-0.5 text-xs tracking-wide text-ll-text-muted uppercase">{activity.meta}</p>
              </div>
            </div>
            {activity.value ? (
              <p className="shrink-0 text-sm font-medium text-white">{activity.value}</p>
            ) : (
              <span className="shrink-0 text-ll-nav-muted">
                <ArrowIcon />
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
