import Image from "next/image";
import type { SuperAdminPostDetail } from "@/lib/types/super-admin-posts";

type SocialPostContentCardProps = {
  post: SuperAdminPostDetail;
};

function formatPostedOn(isoDate: string) {
  const date = new Date(isoDate);
  const datePart = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
  const timePart = new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(date);

  return `${datePart} • ${timePart}`;
}

function formatCount(value: number) {
  if (value >= 1000) {
    return `${(value / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  }
  return value.toLocaleString();
}

function HeartIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function CommentIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
      <polyline points="16 6 12 2 8 6" />
      <line x1="12" x2="12" y1="2" y2="15" />
    </svg>
  );
}

export function SocialPostContentCard({ post }: SocialPostContentCardProps) {
  return (
    <section className="rounded-2xl bg-ll-card p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ll-card-elevated text-sm font-semibold text-ll-primary">
            {post.userInitials}
          </div>
          <div>
            <p className="font-medium text-white">{post.userName}</p>
            <p className="text-xs text-ll-label">{post.userHandle}</p>
          </div>
        </div>
        <p className="text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
          Posted on {formatPostedOn(post.timestamp)}
        </p>
      </div>

      <blockquote className="mt-6 text-base leading-relaxed text-white italic">
        &ldquo;{post.content}&rdquo;
      </blockquote>

      {post.images.length > 0 ? (
        <div className={`mt-6 grid gap-4 ${post.images.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
          {post.images.map((image, index) => (
            <div
              key={`${post.id}-image-${index}`}
              className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-ll-input"
            >
              <Image
                src={image}
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 320px"
              />
            </div>
          ))}
        </div>
      ) : null}

      <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-white/10 pt-5 text-sm text-ll-text-muted">
        <span className="inline-flex items-center gap-2">
          <HeartIcon />
          {formatCount(post.likes)}
        </span>
        <span className="inline-flex items-center gap-2">
          <CommentIcon />
          {formatCount(post.comments)}
        </span>
        <span className="inline-flex items-center gap-2">
          <ShareIcon />
          {post.shares}
        </span>
      </div>
    </section>
  );
}
