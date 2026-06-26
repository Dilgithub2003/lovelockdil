import Link from "next/link";
import { SUPER_ADMIN_ROUTES } from "@/lib/constants/super-admin-routes";
import type { SuperAdminPostDetail } from "@/lib/types/super-admin-posts";

type SocialPostDetailHeaderProps = {
  post: SuperAdminPostDetail;
};

function BackIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SocialPostDetailHeader({ post }: SocialPostDetailHeaderProps) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
      <div className="flex items-start gap-4">
        <Link
          href={SUPER_ADMIN_ROUTES.social}
          className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ll-card text-ll-nav-muted transition-colors hover:text-white"
          aria-label="Back to post management"
        >
          <BackIcon />
        </Link>
        <div>
          <nav className="text-sm text-ll-text-muted">
            Post Management <span className="text-ll-primary">› Details</span>
          </nav>
          <h1 className="mt-2 text-3xl font-semibold text-white md:text-4xl">
            {post.displayId}
          </h1>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        {post.status === "flagged" ? (
          <span className="inline-flex rounded-full border border-ll-primary/40 bg-ll-primary/10 px-4 py-2 text-xs font-semibold tracking-widest text-ll-primary uppercase">
            Flagged Content
          </span>
        ) : null}
        <span className="inline-flex rounded-full border border-white/15 bg-ll-card px-4 py-2 text-xs font-semibold tracking-widest text-white uppercase">
          Priority: {post.priority}
        </span>
      </div>
    </div>
  );
}
