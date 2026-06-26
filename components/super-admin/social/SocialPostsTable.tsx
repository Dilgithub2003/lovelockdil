"use client";

import Image from "next/image";
import Link from "next/link";
import { SUPER_ADMIN_POST_STATUS_LABELS } from "@/lib/constants/super-admin-posts";
import { superAdminSocialPostRoute } from "@/lib/constants/super-admin-routes";
import type { SuperAdminCommunityPost } from "@/lib/types/super-admin-posts";

type SocialPostsTableProps = {
  posts: SuperAdminCommunityPost[];
  totalCount: number;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
};

function formatTimestamp(isoDate: string) {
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

  return { datePart, timePart };
}

function statusClassName(status: SuperAdminCommunityPost["status"]) {
  if (status === "public") {
    return "border-ll-primary/40 bg-ll-primary/10 text-ll-primary";
  }
  if (status === "flagged") {
    return "border-amber-500/30 bg-amber-500/10 text-amber-300";
  }
  return "border-white/15 bg-ll-card-elevated text-ll-text-muted";
}

function getPageNumbers(current: number, total: number) {
  if (total <= 5) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  const pages = new Set<number>([1, total, current, current - 1, current + 1]);
  return [...pages]
    .filter((page) => page >= 1 && page <= total)
    .sort((a, b) => a - b);
}

function ChevronLeftIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="m9 18 6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MoreIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <circle cx="12" cy="5" r="1.5" />
      <circle cx="12" cy="12" r="1.5" />
      <circle cx="12" cy="19" r="1.5" />
    </svg>
  );
}

export function SocialPostsTable({
  posts,
  totalCount,
  page,
  pageSize,
  onPageChange,
}: SocialPostsTableProps) {
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const start = totalCount === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalCount);
  const pageNumbers = getPageNumbers(page, totalPages);

  return (
    <section className="overflow-hidden rounded-2xl bg-ll-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left">
          <thead>
            <tr className="border-b border-white/10 text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
              <th className="px-6 py-4 font-medium">User</th>
              <th className="px-4 py-4 font-medium">Content Preview</th>
              <th className="px-4 py-4 font-medium">Timestamp</th>
              <th className="px-4 py-4 font-medium">Status</th>
              <th className="px-6 py-4 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {posts.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-sm text-ll-text-muted">
                  No community posts match your filters.
                </td>
              </tr>
            ) : (
              posts.map((post) => {
                const { datePart, timePart } = formatTimestamp(post.timestamp);

                return (
                  <tr key={post.id} className="transition-colors hover:bg-white/[0.02]">
                    <td className="px-6 py-4">
                      <Link
                        href={superAdminSocialPostRoute(post.id)}
                        className="flex items-center gap-3"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ll-card-elevated text-xs font-semibold text-ll-primary">
                          {post.userInitials}
                        </div>
                        <div>
                          <p className="font-medium text-white">{post.userName}</p>
                          <p className="text-xs text-ll-label">{post.userHandle}</p>
                        </div>
                      </Link>
                    </td>
                    <td className="px-4 py-4">
                      <Link
                        href={superAdminSocialPostRoute(post.id)}
                        className="flex max-w-md items-start gap-3"
                      >
                        {post.isImagePost && post.imageUrl ? (
                          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-ll-input">
                            <Image
                              src={post.imageUrl}
                              alt=""
                              fill
                              className="object-cover"
                              sizes="40px"
                            />
                          </div>
                        ) : null}
                        <p className="line-clamp-2 text-sm text-ll-text-muted">
                          {post.contentPreview}
                        </p>
                      </Link>
                    </td>
                    <td className="px-4 py-4">
                      <Link
                        href={superAdminSocialPostRoute(post.id)}
                        className="block"
                      >
                        <p className="text-sm text-white">{datePart}</p>
                        <p className="text-xs text-ll-text-muted">{timePart}</p>
                      </Link>
                    </td>
                    <td className="px-4 py-4">
                      <Link href={superAdminSocialPostRoute(post.id)} className="inline-flex">
                        <span
                          className={`inline-flex rounded-full border px-3 py-1 text-[10px] font-semibold tracking-widest uppercase ${statusClassName(post.status)}`}
                        >
                          {SUPER_ADMIN_POST_STATUS_LABELS[post.status]}
                        </span>
                      </Link>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link
                        href={superAdminSocialPostRoute(post.id)}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full text-ll-nav-muted transition-colors hover:bg-white/5 hover:text-white"
                        aria-label={`View post ${post.id}`}
                      >
                        <MoreIcon />
                      </Link>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-3 border-t border-white/10 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ll-text-muted">
          Showing {start} to {end} of {totalCount.toLocaleString()} entries
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onPageChange(page - 1)}
            disabled={page <= 1}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-ll-nav-muted transition-colors hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Previous page"
          >
            <ChevronLeftIcon />
          </button>
          {pageNumbers.map((pageNumber, index) => {
            const previous = pageNumbers[index - 1];
            const showEllipsis = previous !== undefined && pageNumber - previous > 1;

            return (
              <span key={pageNumber} className="flex items-center gap-2">
                {showEllipsis ? (
                  <span className="px-1 text-xs text-ll-nav-muted">...</span>
                ) : null}
                <button
                  type="button"
                  onClick={() => onPageChange(pageNumber)}
                  className={`flex h-9 min-w-9 items-center justify-center rounded-full px-2 text-sm transition-colors ${
                    pageNumber === page
                      ? "bg-ll-primary font-semibold text-ll-bg"
                      : "text-ll-nav-muted hover:text-white"
                  }`}
                >
                  {pageNumber}
                </button>
              </span>
            );
          })}
          <button
            type="button"
            onClick={() => onPageChange(page + 1)}
            disabled={page >= totalPages}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-ll-nav-muted transition-colors hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Next page"
          >
            <ChevronRightIcon />
          </button>
        </div>
      </div>
    </section>
  );
}
