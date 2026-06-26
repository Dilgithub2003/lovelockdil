"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import type { SuperAdminPostDetail } from "@/lib/types/super-admin-posts";

type SocialPostAdminActionsProps = {
  post: SuperAdminPostDetail;
};

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
      <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <path d="m1 1 22 22" />
      <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  );
}

export function SocialPostAdminActions({ post }: SocialPostAdminActionsProps) {
  const [content, setContent] = useState(post.content);

  return (
    <section className="rounded-2xl bg-ll-card p-6">
      <p className="text-[10px] font-medium tracking-widest text-ll-label uppercase">
        Modify Content
      </p>
      <h2 className="mt-1 text-lg font-semibold text-white">Administrative Actions</h2>

      <textarea
        value={content}
        onChange={(event) => setContent(event.target.value)}
        rows={6}
        className="mt-5 w-full resize-none rounded-2xl border border-white/10 bg-ll-card-elevated px-4 py-4 text-sm leading-relaxed text-white outline-none transition-colors focus:border-ll-primary/40"
        aria-label="Edit post content"
      />

      <Button type="button" className="mt-4 w-full gap-2 normal-case tracking-normal">
        <CheckIcon />
        Update &amp; Resolve
      </Button>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-ll-card-elevated px-4 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          <EyeOffIcon />
          Hide Post
        </button>
        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-ll-card-elevated px-4 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          <TrashIcon />
          Delete Post
        </button>
      </div>

      <div className="mt-6 rounded-2xl border border-white/10 bg-ll-card-elevated p-4">
        <p className="text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
          Current Visibility Status
        </p>
        <div className="mt-3 flex items-start gap-3">
          <span className="mt-0.5 text-ll-primary">
            <GlobeIcon />
          </span>
          <div>
            <p className="flex items-center gap-2 text-sm font-medium text-white">
              <span className="h-2 w-2 rounded-full bg-ll-primary" aria-hidden />
              {post.visibilityLabel}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
