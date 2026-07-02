import { VENDER_ADMIN_INSIGHT } from "@/lib/constants/vender-admin";

function SparkleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="m12 3 1.9 5.8H20l-4.8 3.5 1.8 5.7L12 14.8 7 18l1.8-5.7L4 8.8h6.1L12 3Z" />
    </svg>
  );
}

export function VenderAdminInsight() {
  return (
    <section className="rounded-2xl border border-ll-primary/20 bg-gradient-to-r from-ll-primary/15 via-ll-card to-ll-card p-6">
      <div className="flex items-start gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ll-primary/20 text-ll-primary">
          <SparkleIcon />
        </span>
        <div>
          <h2 className="text-base font-semibold text-white">{VENDER_ADMIN_INSIGHT.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-ll-text-muted">
            {VENDER_ADMIN_INSIGHT.message}
          </p>
        </div>
      </div>
    </section>
  );
}
