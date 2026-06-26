import type { SuperAdminPostDetail } from "@/lib/types/super-admin-posts";

type SocialPostMetadataCardsProps = {
  post: SuperAdminPostDetail;
};

export function SocialPostMetadataCards({ post }: SocialPostMetadataCardsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <section className="rounded-2xl bg-ll-card px-5 py-4">
        <p className="text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
          IP Address
        </p>
        <p className="mt-2 text-sm font-medium text-white">{post.ipAddress}</p>
      </section>

      <section className="rounded-2xl bg-ll-card px-5 py-4">
        <p className="text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
          Report Count
        </p>
        <p className="mt-2 text-sm font-medium text-ll-primary">
          {post.reportCount} Active
        </p>
      </section>

      <section className="rounded-2xl bg-ll-card px-5 py-4">
        <p className="text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
          Sentiment
        </p>
        <p className="mt-2 text-sm font-medium text-ll-primary">{post.sentiment}</p>
      </section>
    </div>
  );
}
