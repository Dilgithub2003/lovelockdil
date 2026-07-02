import { VENDER_ADMIN_APPROVAL_QUEUE } from "@/lib/constants/vender-admin";

function formatRequestDate(isoDate: string) {
  const date = new Date(isoDate);
  const datePart = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
  const timePart = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);

  return `${datePart}, ${timePart}`;
}

export function VenderAdminApprovalQueue() {
  return (
    <section className="rounded-2xl border border-white/10 bg-ll-card">
      <div className="flex flex-col gap-3 border-b border-white/10 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold text-white">Approval Queue</h2>
          <span className="rounded-full border border-ll-primary/30 bg-ll-primary/10 px-3 py-1 text-[10px] font-semibold tracking-widest text-ll-primary uppercase">
            Action Required
          </span>
        </div>
        <button
          type="button"
          className="text-sm font-medium text-ll-primary transition-opacity hover:opacity-80"
        >
          View All Queue
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left">
          <thead>
            <tr className="border-b border-white/10 text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
              <th className="px-6 py-4 font-medium">Vendor Details</th>
              <th className="px-4 py-4 font-medium">Request Date</th>
              <th className="px-6 py-4 text-right font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {VENDER_ADMIN_APPROVAL_QUEUE.map((item) => (
              <tr key={item.id} className="border-b border-white/10 last:border-b-0">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ll-card-elevated text-xs font-semibold text-ll-primary">
                      {item.initials}
                    </div>
                    <div>
                      <p className="font-medium text-white">{item.name}</p>
                      <p className="text-xs text-ll-text-muted">{item.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4 text-sm text-ll-text-muted">
                  {formatRequestDate(item.requestedAt)}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      className="rounded-full bg-ll-primary px-4 py-2 text-xs font-semibold text-ll-bg transition-opacity hover:opacity-90"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      className="rounded-full border border-white/15 bg-ll-card-elevated px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                    >
                      Reject
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
