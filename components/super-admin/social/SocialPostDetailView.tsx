"use client";

import { notFound } from "next/navigation";
import { SocialPostAdminActions } from "@/components/super-admin/social/SocialPostAdminActions";
import { SocialPostContentCard } from "@/components/super-admin/social/SocialPostContentCard";
import { SocialPostDetailHeader } from "@/components/super-admin/social/SocialPostDetailHeader";
import { SocialPostLogEvents } from "@/components/super-admin/social/SocialPostLogEvents";
import { SocialPostMetadataCards } from "@/components/super-admin/social/SocialPostMetadataCards";
import { getSuperAdminPostDetailById } from "@/lib/utils/super-admin-post-mapper";

type SocialPostDetailViewProps = {
  postId: string;
};

export function SocialPostDetailView({ postId }: SocialPostDetailViewProps) {
  const post = getSuperAdminPostDetailById(postId);
  if (!post) notFound();

  return (
    <div className="flex flex-col gap-6">
      <SocialPostDetailHeader post={post} />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.4fr)_minmax(320px,1fr)]">
        <div className="flex flex-col gap-4">
          <SocialPostContentCard post={post} />
          <SocialPostMetadataCards post={post} />
        </div>

        <div className="flex flex-col gap-4">
          <SocialPostAdminActions post={post} />
          <SocialPostLogEvents events={post.logEvents} />
        </div>
      </div>
    </div>
  );
}
