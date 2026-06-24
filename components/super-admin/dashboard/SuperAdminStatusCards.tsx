import {
  SUPER_ADMIN_PENDING_APPROVALS,
  SUPER_ADMIN_SERVER_HEALTH,
} from "@/lib/constants/super-admin";
import { SUPER_ADMIN_ROUTES } from "@/lib/constants/super-admin-routes";
import Link from "next/link";

function ShieldIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

export function SuperAdminServerHealth() {
  const { percent, status, message } = SUPER_ADMIN_SERVER_HEALTH;
  const circumference = 2 * Math.PI * 42;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <section className="rounded-2xl bg-ll-card p-6">
      <h2 className="mb-6 text-lg font-semibold text-white">Server Health</h2>

      <div className="flex flex-col items-center">
        <div className="relative h-36 w-36">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100" aria-hidden>
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              className="text-ll-input"
            />
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className="text-ll-primary transition-all"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-3xl font-semibold text-white">{percent}%</span>
          </div>
        </div>

        <p className="mt-4 text-center text-sm text-ll-text-muted">{message}</p>

        <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-[10px] font-semibold tracking-widest text-white uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-ll-primary" />
          {status}
        </span>
      </div>
    </section>
  );
}

export function SuperAdminPendingApprovals() {
  const { count, label } = SUPER_ADMIN_PENDING_APPROVALS;

  return (
    <section className="flex h-full flex-col rounded-2xl bg-ll-card p-6">
      <h2 className="mb-6 text-lg font-semibold text-white">Pending Approvals</h2>

      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <span className="mb-4 text-ll-primary">
          <ShieldIcon />
        </span>
        <p className="text-4xl font-semibold text-white">{count}</p>
        <p className="mt-2 max-w-[200px] text-sm text-ll-text-muted">{label}</p>
        <Link
          href={SUPER_ADMIN_ROUTES.vendors}
          className="mt-6 inline-flex items-center justify-center rounded-full bg-ll-primary px-6 py-3 text-sm font-semibold tracking-widest text-ll-bg uppercase transition-opacity hover:opacity-90"
        >
          Review Now
        </Link>
      </div>
    </section>
  );
}
