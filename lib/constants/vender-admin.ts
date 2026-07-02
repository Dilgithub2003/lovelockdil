import { VENDER_ADMIN_ROUTES } from "@/lib/constants/vender-admin-routes";

export const VENDER_ADMIN_NAV = [
  // {
  //   id: "transactions",
  //   label: "Transactions",
  //   href: VENDER_ADMIN_ROUTES.transactions,
  //   icon: "transactions",
  // },
  { id: "vendors", label: "Vendors", href: VENDER_ADMIN_ROUTES.vendors, icon: "vendors" },
  { id: "products", label: "Products", href: VENDER_ADMIN_ROUTES.products, icon: "products" },
//  { id: "posts", label: "Posts", href: VENDER_ADMIN_ROUTES.posts, icon: "posts" },
  { id: "home", label: "Analytics", href: VENDER_ADMIN_ROUTES.home, icon: "analytics" },
  { id: "settings", label: "Settings", href: VENDER_ADMIN_ROUTES.settings, icon: "settings" },
] as const;

export const VENDER_ADMIN_USER = {
  name: "Alex Mercer",
  shortName: "Alex",
  role: "Global Admin",
  topRole: "Admin",
  initials: "AM",
};

export const VENDER_ADMIN_STATS = [
  {
    id: "total-vendors",
    label: "Total Vendors",
    value: "1,248",
    sublabel: "+12.5% vs last month",
    icon: "vendors",
    trend: true,
  },
  {
    id: "active-vendors",
    label: "Active Vendors",
    value: "942",
    sublabel: "High engagement score",
    icon: "shield",
    verified: true,
  },
  {
    id: "pending-approvals",
    label: "Pending Approvals",
    value: "37",
    sublabel: "8 new requests today",
    icon: "clipboard",
    highlighted: true,
  },
] as const;

export const VENDER_ADMIN_APPROVAL_QUEUE = [
  {
    id: "approval-1",
    name: "Velvet Rose Boutique",
    email: "contact@velvetrose.io",
    requestedAt: "2023-10-24T10:45:00Z",
    initials: "VR",
  },
] as const;

export const VENDER_ADMIN_QUICK_LINKS = [
  {
    id: "manage-vendors",
    title: "Manage Vendors",
    description: "Audit profile details and permissions",
    icon: "vendors",
    href: VENDER_ADMIN_ROUTES.vendors,
  },
  {
    id: "manage-products",
    title: "Manage Products",
    description: "Gifts, experiences, and vouchers",
    icon: "products",
    href: VENDER_ADMIN_ROUTES.products,
  },
  {
    id: "manage-orders",
    title: "Manage Orders",
    description: "Track fulfilment and disputes",
    icon: "orders",
    href: VENDER_ADMIN_ROUTES.orders,
  },
] as const;

export const VENDER_ADMIN_NEW_REGISTRATIONS = [
  {
    id: "reg-1",
    name: "Aurora Petals",
    description: "Florist & Decor specialist",
    time: "2 mins ago",
  },
  {
    id: "reg-2",
    name: "Midnight Bites",
    description: "Gourmet catering service",
    time: "45 mins ago",
  },
] as const;

export const VENDER_ADMIN_LATEST_ORDERS = [
  {
    id: "ORD-9902",
    customer: "David K.",
    amount: 450,
  },
  {
    id: "ORD-9901",
    customer: "Elena S.",
    amount: 1200,
  },
] as const;

export const VENDER_ADMIN_INSIGHT = {
  title: "Admin Insight",
  message:
    "Vendor registration is up by 15% this week. Consider increasing the review team capacity to maintain our 24h approval SLA.",
};
