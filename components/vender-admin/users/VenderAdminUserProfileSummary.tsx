import {
  formatVenderAdminAssets,
  formatVenderAdminJoinedDate,
  VENDER_ADMIN_USER_TIER_LABELS,
} from "@/lib/vender-admin-user-detail";
import type { VenderAdminUserDetail } from "@/lib/types/vender-admin-vendors";

type VenderAdminUserProfileSummaryProps = {
  user: VenderAdminUserDetail;
};

export function VenderAdminUserProfileSummary({ user }: VenderAdminUserProfileSummaryProps) {
  return (
    <article className="relative overflow-hidden rounded-2xl  border-white/10 bg-ll-card p-6">
      <span className="absolute top-0 left-0 h-full w-1 bg-ll-primary" aria-hidden />

      <div className="flex flex-col items-center text-center">
        <div className="flex h-28 w-28 items-center justify-center rounded-full bg-ll-card-elevated text-3xl font-semibold text-ll-primary">
          {user.initials}
        </div>
        <h2 className="mt-5 text-2xl font-semibold text-white">{user.name}</h2>
        <p className="mt-2 text-[10px] font-semibold tracking-[0.2em] text-ll-primary uppercase">
          {VENDER_ADMIN_USER_TIER_LABELS[user.tier]}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
        <div>
          <p className="text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
            Total Assets
          </p>
          <p className="mt-1 text-sm font-semibold text-white">
            {formatVenderAdminAssets(user.totalAssets)}
          </p>
        </div>
        <div>
          <p className="text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
            Joined
          </p>
          <p className="mt-1 text-sm font-semibold text-white">
            {formatVenderAdminJoinedDate(user.registeredAt)}
          </p>
        </div>
      </div>
    </article>
  );
}
