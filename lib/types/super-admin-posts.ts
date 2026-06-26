export type SuperAdminPostStatus = "public" | "hidden" | "flagged";

export type SuperAdminPostDateRange = "last_7_days" | "custom";

export type SuperAdminPostStatusFilter = "all" | SuperAdminPostStatus;

export type SuperAdminCommunityPost = {
  id: string;
  userName: string;
  userHandle: string;
  userInitials: string;
  contentPreview: string;
  isImagePost: boolean;
  imageUrl?: string;
  timestamp: string;
  status: SuperAdminPostStatus;
};

export type SuperAdminPostPriority = "high" | "medium" | "low";

export type SuperAdminPostLogEventStatus = "completed" | "current" | "upcoming";

export type SuperAdminPostLogEvent = {
  id: string;
  title: string;
  description: string;
  time: string;
  status: SuperAdminPostLogEventStatus;
};

export type SuperAdminPostDetail = SuperAdminCommunityPost & {
  displayId: string;
  priority: SuperAdminPostPriority;
  content: string;
  images: string[];
  likes: number;
  comments: number;
  shares: number;
  ipAddress: string;
  reportCount: number;
  sentiment: string;
  visibilityLabel: string;
  logEvents: SuperAdminPostLogEvent[];
};
