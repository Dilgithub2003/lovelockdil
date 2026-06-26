import { SUPER_ADMIN_COMMUNITY_POSTS } from "@/lib/constants/super-admin-posts";
import type {
  SuperAdminCommunityPost,
  SuperAdminPostDetail,
  SuperAdminPostLogEvent,
  SuperAdminPostPriority,
} from "@/lib/types/super-admin-posts";

const SECONDARY_IMAGES = ["/gift.png", "/voucher.png", "/experiece.png"];

function formatDisplayId(id: string) {
  return `Post#${id.replace("POST-", "")}`;
}

function stripPreview(preview: string) {
  return preview
    .replace(/^\[Image Post\]\s*/i, "")
    .replace(/^["']|["']$/g, "")
    .trim();
}

function hashCode(value: string) {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(index);
    hash |= 0;
  }
  return Math.abs(hash);
}

function getPriority(status: SuperAdminCommunityPost["status"]): SuperAdminPostPriority {
  if (status === "flagged") return "high";
  if (status === "hidden") return "medium";
  return "low";
}

function buildImages(post: SuperAdminCommunityPost): string[] {
  if (post.id === "POST-8122") {
    return ["/experiece.png", "/gift.png"];
  }

  if (!post.isImagePost || !post.imageUrl) {
    return [];
  }

  const secondary = SECONDARY_IMAGES.find((image) => image !== post.imageUrl) ?? "/gift.png";
  return post.status === "flagged" ? [post.imageUrl, secondary] : [post.imageUrl];
}

function buildContent(post: SuperAdminCommunityPost) {
  if (post.id === "POST-8122") {
    return "Finally visited the sanctuary we talked about. It feels so quiet here, like the world just stopped for a second. Miss you more today.";
  }

  return stripPreview(post.contentPreview);
}

function buildEngagement(post: SuperAdminCommunityPost) {
  const seed = hashCode(post.id);

  if (post.id === "POST-8122") {
    return { likes: 1200, comments: 248, shares: 12 };
  }

  return {
    likes: 120 + (seed % 900),
    comments: 20 + (seed % 180),
    shares: 3 + (seed % 40),
  };
}

function buildLogEvents(post: SuperAdminCommunityPost): SuperAdminPostLogEvent[] {
  if (post.status === "flagged") {
    return [
      {
        id: "reported",
        title: "Reported by System AI",
        description: "Flagged for potential sensitive content",
        time: "2 hours ago",
        status: "completed",
      },
      {
        id: "viewed",
        title: "Viewed by Admin Marc",
        description: "Initial review started",
        time: "1 hour ago",
        status: "completed",
      },
      {
        id: "status",
        title: "Status Updated",
        description: "Marked as 'Review Pending'",
        time: "Just now",
        status: "current",
      },
    ];
  }

  if (post.status === "hidden") {
    return [
      {
        id: "hidden",
        title: "Post Hidden",
        description: "Visibility restricted by moderation policy",
        time: "3 hours ago",
        status: "completed",
      },
      {
        id: "viewed",
        title: "Viewed by Admin Alex",
        description: "Hidden post audit completed",
        time: "1 hour ago",
        status: "current",
      },
    ];
  }

  return [
    {
      id: "published",
      title: "Post Published",
      description: "Visible to all approved connections",
      time: "Posted recently",
      status: "completed",
    },
  ];
}

function buildSentiment(post: SuperAdminCommunityPost) {
  if (post.id === "POST-8122" || post.status === "flagged") {
    return "Melancholic";
  }
  if (post.status === "hidden") {
    return "Neutral";
  }
  return "Positive";
}

export function getSuperAdminPostById(id: string): SuperAdminCommunityPost | undefined {
  return SUPER_ADMIN_COMMUNITY_POSTS.find((post) => post.id === id);
}

export function superAdminPostToDetail(post: SuperAdminCommunityPost): SuperAdminPostDetail {
  const engagement = buildEngagement(post);
  const seed = hashCode(post.id);

  return {
    ...post,
    displayId: formatDisplayId(post.id),
    priority: getPriority(post.status),
    content: buildContent(post),
    images: buildImages(post),
    ...engagement,
    ipAddress: `192.168.${(seed % 200) + 1}.${(seed % 200) + 10}`,
    reportCount: post.status === "flagged" ? 12 : post.status === "hidden" ? 4 : 0,
    sentiment: buildSentiment(post),
    visibilityLabel:
      post.status === "hidden"
        ? "Hidden: Restricted from public sanctuary feed"
        : "Public: Visible to all approved connections",
    logEvents: buildLogEvents(post),
  };
}

export function getSuperAdminPostDetailById(id: string): SuperAdminPostDetail | undefined {
  const post = getSuperAdminPostById(id);
  if (!post) return undefined;
  return superAdminPostToDetail(post);
}
