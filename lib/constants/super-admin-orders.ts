import type {
  SuperAdminOrder,
  SuperAdminOrderDateRange,
  SuperAdminOrderProductTypeFilter,
  SuperAdminOrderStateFilter,
} from "@/lib/types/super-admin-orders";

export const SUPER_ADMIN_ORDER_STATE_FILTERS: {
  id: SuperAdminOrderStateFilter;
  label: string;
}[] = [
  { id: "all", label: "All States" },
  { id: "pending", label: "Processing" },
  { id: "paid", label: "Paid" },
  { id: "delivered", label: "Completed" },
];

export const SUPER_ADMIN_ORDER_PRODUCT_TYPE_FILTERS: {
  id: SuperAdminOrderProductTypeFilter;
  label: string;
}[] = [
  { id: "all", label: "All Product Types" },
  { id: "gift", label: "Gift Products" },
  { id: "experience", label: "Experiences" },
  { id: "voucher", label: "Vouchers" },
];

export const SUPER_ADMIN_ORDER_DATE_RANGES: {
  id: SuperAdminOrderDateRange;
  label: string;
}[] = [
  { id: "last_7_days", label: "Last 7 Days" },
  { id: "last_30_days", label: "Last 30 Days" },
  { id: "last_90_days", label: "Last 90 Days" },
  { id: "all_time", label: "All Time" },
];

export const SUPER_ADMIN_ORDER_STATE_LABELS = {
  pending: "PROCESSING",
  paid: "PAID",
  delivered: "COMPLETED",
} as const;

export const SUPER_ADMIN_ORDER_PRODUCT_TYPE_LABELS = {
  gift: "GIFT",
  experience: "EXPERIENCE",
  voucher: "VOUCHER",
} as const;

export const SUPER_ADMIN_ORDER_SUMMARY = {
  monthlyVolume: 42900,
  monthlyVolumeChange: 12.4,
  monthlyVolumeProgress: 72,
  pendingClearance: 3150,
  pendingHeld: 2,
  pendingProgress: 28,
};

const FEATURED_ORDERS: SuperAdminOrder[] = [
  {
    id: "ORD-90210",
    customerName: "Elena Vance",
    customerEmail: "elena.vance@email.com",
    customerInitials: "EV",
    date: "2023-10-24",
    productName: "Silk Evening Gown",
    sku: "GIFT-0292",
    productType: "gift",
    state: "delivered",
    amount: 1240,
    vendorName: "Velvet Sanctuary",
  },
  {
    id: "ORD-90209",
    customerName: "Marcus Thorne",
    customerEmail: "m.thorne@corp.io",
    customerInitials: "MT",
    date: "2023-10-24",
    productName: "Private Chef Experience",
    sku: "EXP-1021",
    productType: "experience",
    state: "pending",
    amount: 850,
    vendorName: "Culinary Loft",
  },
  {
    id: "ORD-90208",
    customerName: "Sophia Laurent",
    customerEmail: "s.laurent@email.com",
    customerInitials: "SL",
    date: "2023-10-23",
    productName: "Spa Sanctuary Voucher",
    sku: "VCH-8842",
    productType: "voucher",
    state: "delivered",
    amount: 320,
    vendorName: "Aura Spa Collective",
  },
  {
    id: "ORD-90207",
    customerName: "David K.",
    customerEmail: "david.k@email.com",
    customerInitials: "DK",
    date: "2023-10-22",
    productName: "Gold-Tier Hamper",
    sku: "GIFT-0011",
    productType: "gift",
    state: "paid",
    amount: 450,
    vendorName: "Velvet Sanctuary",
  },
];

const ORDER_TEMPLATES: Omit<SuperAdminOrder, "id">[] = [
  {
    customerName: "Amelia Chen",
    customerEmail: "a.chen@email.com",
    customerInitials: "AC",
    date: "2023-10-21",
    productName: "Midnight Velvet Hamper",
    sku: "GIFT-0188",
    productType: "gift",
    state: "delivered",
    amount: 320,
    vendorName: "Velvet Sanctuary",
  },
  {
    customerName: "Oliver Nash",
    customerEmail: "o.nash@sanctuary.io",
    customerInitials: "ON",
    date: "2023-10-20",
    productName: "Sunset Rooftop Dinner",
    sku: "EXP-3301",
    productType: "experience",
    state: "pending",
    amount: 520,
    vendorName: "Skyline Dining",
  },
  {
    customerName: "James Wright",
    customerEmail: "j.wright@corp.io",
    customerInitials: "JW",
    date: "2023-10-19",
    productName: "Sanctuary Gift Voucher",
    sku: "VCH-7710",
    productType: "voucher",
    state: "paid",
    amount: 150,
    vendorName: "Aura Spa Collective",
  },
  {
    customerName: "Julianne V.",
    customerEmail: "julianne.v@email.com",
    customerInitials: "JV",
    date: "2023-10-18",
    productName: "Velvet Silk Robe",
    sku: "GIFT-0293",
    productType: "gift",
    state: "delivered",
    amount: 980,
    vendorName: "Velvet Sanctuary",
  },
];

function buildSuperAdminOrders(): SuperAdminOrder[] {
  const orders: SuperAdminOrder[] = [...FEATURED_ORDERS];

  for (let index = 0; orders.length < 128; index += 1) {
    const template = ORDER_TEMPLATES[index % ORDER_TEMPLATES.length];
    const orderNumber = 90206 - index;

    orders.push({
      ...template,
      id: `ORD-${orderNumber}`,
      amount: template.amount + (index % 5) * 25,
      date: `2023-10-${String(Math.max(1, 24 - Math.floor(index / 6))).padStart(2, "0")}`,
    });
  }

  return orders;
}

export const SUPER_ADMIN_ORDERS = buildSuperAdminOrders();
export const SUPER_ADMIN_ORDERS_PAGE_SIZE = 4;
