import { SUPER_ADMIN_POST_SUMMARY } from "@/lib/constants/super-admin-posts";

export function SocialPostStats() {
  return (
    <div className="flex flex-wrap gap-3">
      <div className="rounded-xl border border-white/10 bg-ll-card px-4 py-3">
        <p className="text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
          Public Posts
        </p>
        <p className="mt-1 text-xl font-semibold text-ll-primary">
          {SUPER_ADMIN_POST_SUMMARY.publicPosts}
        </p>
      </div>
      <div className="rounded-xl border border-white/10 bg-ll-card px-4 py-3">
        <p className="text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
          Flagged/Hidden
        </p>
        <p className="mt-1 text-xl font-semibold text-amber-400/90">
          {SUPER_ADMIN_POST_SUMMARY.flaggedHidden.toLocaleString()}
        </p>
      </div>
    </div>
  );
}
