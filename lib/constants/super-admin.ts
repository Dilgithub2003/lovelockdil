import { SUPER_ADMIN_ROUTES } from "@/lib/constants/super-admin-routes";

export const SUPER_ADMIN_NAV = [
  { id: "home", label: "Home", href: SUPER_ADMIN_ROUTES.home, icon: "home" },

  { id: "users", label: "Users", href: SUPER_ADMIN_ROUTES.users, icon: "users" },
  {
    id: "transactions",
    label: "Transactions",
    href: SUPER_ADMIN_ROUTES.transactions,
    icon: "transactions",
  },
  { id: "vendors", label: "Vendors", href: SUPER_ADMIN_ROUTES.vendors, icon: "vendors" },
  { id: "products", label: "Product", href: SUPER_ADMIN_ROUTES.products, icon: "product" },
  { id: "social", label: "Social", href: SUPER_ADMIN_ROUTES.social, icon: "social" },
  { id: "settings", label: "Settings", href: SUPER_ADMIN_ROUTES.settings, icon: "settings" },
] as const;

export const SUPER_ADMIN_USER = {
  name: "Alex Mercer",
  shortName: "Alex",
  role: "Global Admin",
  topRole: "Super Admin",
  initials: "AM",
};

export const SUPER_ADMIN_STATS = [
  {
    id: "users",
    label: "Total Users",
    value: "124,500",
    change: "+12%",
    icon: "users",
  },
  {
    id: "vendors",
    label: "Total Vendors",
    value: "1,840",
    change: "+5%",
    icon: "vendors",
  },
  {
    id: "transactions",
    label: "Transactions",
    value: "450,230",
    icon: "transactions",
  },
  {
    id: "volume",
    label: "Total Volume",
    value: "$12.4M",
    icon: "wallet",
    highlighted: true,
  },
] as const;

export const SUPER_ADMIN_ACTIVITIES = [
  {
    id: "1",
    title: "User Joined",
    description: "Elena Gilbert signed up via mobile app",
    time: "2 mins ago",
    icon: "user",
  },
  {
    id: "2",
    title: "Vendor Approved",
    description: "Sanctuary Gifts LLC passed verification",
    time: "14 mins ago",
    icon: "vendor",
  },
  {
    id: "3",
    title: "High Value TX",
    description: "Transaction #88291 exceeded $5,000",
    time: "28 mins ago",
    icon: "transaction",
  },
  {
    id: "4",
    title: "Content Flagged",
    description: "Review post flagged for manual moderation",
    time: "1 hour ago",
    icon: "flag",
  },
] as const;

export const SUPER_ADMIN_QUICK_ACTIONS = [
  { id: "manage-users", label: "Manage Users", icon: "users", href: SUPER_ADMIN_ROUTES.users },
  { id: "tx-logs", label: "TX Logs", icon: "logs", href: SUPER_ADMIN_ROUTES.transactions },
  { id: "review-posts", label: "Review Posts", icon: "posts", href: SUPER_ADMIN_ROUTES.social },
  { id: "product", label: "Product", icon: "product", href: SUPER_ADMIN_ROUTES.products },
  { id: "orders", label: "Orders", icon: "orders", href: SUPER_ADMIN_ROUTES.orders },
] as const;

export const SUPER_ADMIN_SERVER_HEALTH = {
  percent: 98,
  status: "ACTIVE",
  message: "All nodes operating within optimal parameters",
};

export const SUPER_ADMIN_PENDING_APPROVALS = {
  count: 24,
  label: "Vendors awaiting verification",
};
