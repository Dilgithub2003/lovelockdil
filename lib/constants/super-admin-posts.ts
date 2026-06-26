import type {
  SuperAdminCommunityPost,
  SuperAdminPostStatusFilter,
} from "@/lib/types/super-admin-posts";

export const SUPER_ADMIN_POST_SUMMARY = {
  totalEntries: 14208,
  publicPosts: "12.8k",
  flaggedHidden: 1408,
  liveMonitoringLabel: "Live monitoring: 14,208 total entries across all vaults",
};

export const SUPER_ADMIN_POST_STATUS_FILTERS: {
  id: SuperAdminPostStatusFilter;
  label: string;
}[] = [
  { id: "all", label: "All Posts" },
  { id: "public", label: "Public" },
  { id: "hidden", label: "Hidden" },
  { id: "flagged", label: "Flagged" },
];

export const SUPER_ADMIN_POST_STATUS_LABELS = {
  public: "PUBLIC",
  hidden: "HIDDEN",
  flagged: "FLAGGED",
} as const;

const FEATURED_POSTS: SuperAdminCommunityPost[] = [
  {
    id: "POST-8122",
    userName: "Elena Moretti",
    userHandle: "@lenaloves_88",
    userInitials: "EM",
    contentPreview:
      '"Finally visited the sanctuary we talked about. It feels so quiet here, like the world just stopped for a second. Miss you more today."',
    isImagePost: true,
    imageUrl: "/experiece.png",
    timestamp: "2023-10-24T20:42:00Z",
    status: "flagged",
  },
  {
    id: "POST-88291",
    userName: "Elena Vance",
    userHandle: "@elena_v",
    userInitials: "EV",
    contentPreview:
      '"Just received the most beautiful silk gown from the sanctuary vault. Truly a masterpiece of craftsmanship..."',
    isImagePost: false,
    timestamp: "2023-10-25T09:15:00Z",
    status: "public",
  },
  {
    id: "POST-88290",
    userName: "Marcus Thorne",
    userHandle: "@m_thorne",
    userInitials: "MT",
    contentPreview: "[Image Post] Our new living room setup feels like a private gallery...",
    isImagePost: true,
    imageUrl: "/gift.png",
    timestamp: "2023-10-25T08:42:00Z",
    status: "public",
  },
  {
    id: "POST-88289",
    userName: "Sophia Laurent",
    userHandle: "@s_laurent",
    userInitials: "SL",
    contentPreview:
      '"The rooftop dinner experience exceeded every expectation. Thank you Love Lock for curating magic..."',
    isImagePost: false,
    timestamp: "2023-10-24T21:30:00Z",
    status: "hidden",
  },
  {
    id: "POST-88288",
    userName: "David K.",
    userHandle: "@david_k",
    userInitials: "DK",
    contentPreview: "[Image Post] Weekend voucher redemption at Aura Spa was perfection...",
    isImagePost: true,
    imageUrl: "/voucher.png",
    timestamp: "2023-10-24T18:05:00Z",
    status: "public",
  },
  {
    id: "POST-88287",
    userName: "Amelia Chen",
    userHandle: "@a_chen",
    userInitials: "AC",
    contentPreview:
      '"Sharing my sanctuary wishlist for the holidays — velvet hampers and candlelit experiences..."',
    isImagePost: false,
    timestamp: "2023-10-24T14:22:00Z",
    status: "flagged",
  },
  {
    id: "POST-88286",
    userName: "Oliver Nash",
    userHandle: "@o_nash",
    userInitials: "ON",
    contentPreview: "[Image Post] Private chef night recap — every course was a story...",
    isImagePost: true,
    imageUrl: "/experiece.png",
    timestamp: "2023-10-24T11:10:00Z",
    status: "public",
  },
  {
    id: "POST-88285",
    userName: "Julianne V.",
    userHandle: "@julianne_v",
    userInitials: "JV",
    contentPreview:
      '"Grateful for the concierge team who arranged a surprise anniversary vault delivery..."',
    isImagePost: false,
    timestamp: "2023-10-23T16:48:00Z",
    status: "public",
  },
  {
    id: "POST-88284",
    userName: "James Wright",
    userHandle: "@j_wright",
    userInitials: "JW",
    contentPreview: "[Image Post] Sunset terrace vibes after the sanctuary gala...",
    isImagePost: true,
    imageUrl: "/gift.png",
    timestamp: "2023-10-23T09:55:00Z",
    status: "hidden",
  },
  {
    id: "POST-88283",
    userName: "Elena Rodriguez",
    userHandle: "@elena_r",
    userInitials: "ER",
    contentPreview:
      '"Does anyone else treat the Love Lock feed like a digital mood board? Asking for a friend..."',
    isImagePost: false,
    timestamp: "2023-10-22T20:12:00Z",
    status: "public",
  },
  {
    id: "POST-88282",
    userName: "Alex Mercer",
    userHandle: "@alex_m",
    userInitials: "AM",
    contentPreview: "[Image Post] Behind the scenes at the sanctuary product vault...",
    isImagePost: true,
    imageUrl: "/voucher.png",
    timestamp: "2023-10-22T13:40:00Z",
    status: "flagged",
  },
];

const POST_TEMPLATES: Omit<SuperAdminCommunityPost, "id">[] = [
  {
    userName: "Nina Brooks",
    userHandle: "@nina_b",
    userInitials: "NB",
    contentPreview: '"Late night thoughts on gifting as a love language in the sanctuary..."',
    isImagePost: false,
    timestamp: "2023-10-21T22:05:00Z",
    status: "public",
  },
  {
    userName: "Chris Hale",
    userHandle: "@chale",
    userInitials: "CH",
    contentPreview: "[Image Post] Vault unboxing day — the packaging alone is art...",
    isImagePost: true,
    imageUrl: "/gift.png",
    timestamp: "2023-10-21T15:30:00Z",
    status: "public",
  },
];

function buildSuperAdminPosts(): SuperAdminCommunityPost[] {
  const posts: SuperAdminCommunityPost[] = [...FEATURED_POSTS];

  for (let index = 0; posts.length < 120; index += 1) {
    const template = POST_TEMPLATES[index % POST_TEMPLATES.length];
    posts.push({
      ...template,
      id: `POST-${88281 - index}`,
      status: index % 7 === 0 ? "hidden" : index % 11 === 0 ? "flagged" : "public",
    });
  }

  return posts;
}

export const SUPER_ADMIN_COMMUNITY_POSTS = buildSuperAdminPosts();
export const SUPER_ADMIN_POSTS_PAGE_SIZE = 10;
