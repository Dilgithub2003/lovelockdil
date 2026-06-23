import type {
  Order,
  OrderDateRange,
  OrderProductTypeFilter,
  OrderStateFilter,
} from "@/lib/types/orders";

export const ORDER_STATE_FILTERS: { id: OrderStateFilter; label: string }[] = [
  { id: "all", label: "All States" },
  { id: "pending", label: "Pending" },
  { id: "paid", label: "Paid" },
  { id: "delivered", label: "Delivered" },
];

export const ORDER_PRODUCT_TYPE_FILTERS: {
  id: OrderProductTypeFilter;
  label: string;
}[] = [
  { id: "all", label: "All Product Types" },
  { id: "gift", label: "Gift Products" },
  { id: "experience", label: "Experiences" },
  { id: "voucher", label: "Vouchers" },
];

export const ORDER_DATE_RANGES: { id: OrderDateRange; label: string }[] = [
  { id: "last_7_days", label: "Last 7 Days" },
  { id: "last_30_days", label: "Last 30 Days" },
  { id: "last_90_days", label: "Last 90 Days" },
  { id: "all_time", label: "All Time" },
];

export const ORDER_STATE_LABELS = {
  pending: "PROCESSING",
  paid: "PAID",
  delivered: "COMPLETED",
} as const;

export const ORDER_PRODUCT_TYPE_LABELS = {
  gift: "GIFT",
  experience: "EXPERIENCE",
  voucher: "VOUCHER",
} as const;

export const ORDER_SUMMARY = {
  monthlyVolume: 42900,
  monthlyVolumeChange: 12.4,
  monthlyVolumeProgress: 72,
  pendingClearance: 3150,
  pendingHeld: 2,
  pendingProgress: 28,
};

export const ORDERS: Order[] = [
  {
    id: "ORD-8921",
    customerName: "Julianne V.",
    customerEmail: "julianne.v@email.com",
    customerInitials: "JV",
    date: "2023-10-24",
    productName: "Velvet Silk Robe",
    sku: "GIFT-0292",
    productType: "gift",
    state: "delivered",
    amount: 1240,
  },
  {
    id: "ORD-8920",
    customerName: "Marcus Thorne",
    customerEmail: "m.thorne@corp.io",
    customerInitials: "MT",
    date: "2023-10-24",
    productName: "Private Chef Experience",
    sku: "EXP-1021",
    productType: "experience",
    state: "pending",
    amount: 850,
  },
  {
    id: "ORD-8919",
    customerName: "Elena A.",
    customerEmail: "elena.a@sanctuary.io",
    customerInitials: "EA",
    date: "2023-10-23",
    productName: "Spa Sanctuary Voucher",
    sku: "VCH-8842",
    productType: "voucher",
    state: "delivered",
    amount: 320,
  },
  {
    id: "ORD-8918",
    customerName: "David K.",
    customerEmail: "david.k@email.com",
    customerInitials: "DK",
    date: "2023-10-22",
    productName: "Gold-Tier Hamper",
    sku: "GIFT-0011",
    productType: "gift",
    state: "paid",
    amount: 450,
  },
  {
    id: "ORD-8917",
    customerName: "Sophia Laurent",
    customerEmail: "s.laurent@email.com",
    customerInitials: "SL",
    date: "2023-10-21",
    productName: "Sunset Rooftop Dinner",
    sku: "EXP-2044",
    productType: "experience",
    state: "paid",
    amount: 520,
  },
  {
    id: "ORD-8916",
    customerName: "James Wright",
    customerEmail: "j.wright@corp.io",
    customerInitials: "JW",
    date: "2023-10-20",
    productName: "Sanctuary Gift Voucher",
    sku: "VCH-7710",
    productType: "voucher",
    state: "pending",
    amount: 150,
  },
  {
    id: "ORD-8915",
    customerName: "Amelia Chen",
    customerEmail: "a.chen@email.com",
    customerInitials: "AC",
    date: "2023-10-18",
    productName: "Midnight Velvet Hamper",
    sku: "GIFT-0188",
    productType: "gift",
    state: "delivered",
    amount: 320,
  },
  {
    id: "ORD-8914",
    customerName: "Oliver Nash",
    customerEmail: "o.nash@sanctuary.io",
    customerInitials: "ON",
    date: "2023-10-15",
    productName: "Private Toast Experience",
    sku: "EXP-3301",
    productType: "experience",
    state: "delivered",
    amount: 450,
  },
];

export const ORDERS_PAGE_SIZE = 4;
