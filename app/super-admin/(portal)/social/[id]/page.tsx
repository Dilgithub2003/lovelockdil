import type { Metadata } from "next";
import { SocialPostDetailView } from "@/components/super-admin/social/SocialPostDetailView";
import { getSuperAdminPostDetailById } from "@/lib/utils/super-admin-post-mapper";

type SuperAdminSocialPostDetailPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: SuperAdminSocialPostDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const post = getSuperAdminPostDetailById(id);

  return {
    title: post ? `Post Details · ${post.displayId}` : "Post Details",
    description: post
      ? `Review and moderate post by ${post.userName}.`
      : "Post details",
  };
}

export default async function SuperAdminSocialPostDetailPage({
  params,
}: SuperAdminSocialPostDetailPageProps) {
  const { id } = await params;

  return <SocialPostDetailView postId={id} />;
}
