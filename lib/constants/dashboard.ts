import type { DashboardActivity, DashboardProduct } from "@/lib/types/dashboard";
import { SELLER_ROUTES } from "@/lib/constants/seller-routes";

export const DASHBOARD_NAV = [
  { label: "Home", href: SELLER_ROUTES.home },
  { label: "Sales", href: SELLER_ROUTES.sales },
  { label: "Transactions", href: SELLER_ROUTES.transactions },
] as const;

export const PRODUCT_FILTERS = [
  { id: "gift", label: "Gift Products" },
  { id: "experiences", label: "Experiences" },
  { id: "vouchers", label: "Vouchers" },
] as const;

export const DASHBOARD_PRODUCTS: DashboardProduct[] = [
  {
    id: "1",
    name: "Midnight Velvet Hamper",
    subtitle: "Limited Edition Collection",
    price: 320,
    image: "/gift.png",
    status: "live",
    views: "1.2k",
    orders: 45,
    rating: 4.9,
    category: "gift",
  },
  {
    id: "2",
    name: "Essence of Sanctuary",
    subtitle: "Signature Fragrance",
    price: 185,
    image: "/voucher.png",
    status: "live",
    views: "890",
    orders: 124,
    rating: 5.0,
    category: "vouchers",
  },
  {
    id: "3",
    name: "Private Toast Experience",
    subtitle: "Bespoke Celebration",
    price: 450,
    image: "/experiece.png",
    status: "out_of_stock",
    views: "2.4k",
    orders: 82,
    rating: 4.8,
    category: "experiences",
  },
  {
    id: "4",
    name: "Sunset Rooftop Dinner",
    subtitle: "Curated Evening Experience",
    price: 520,
    image: "/experiece.png",
    status: "live",
    views: "1.8k",
    orders: 36,
    rating: 4.7,
    category: "experiences",
  },
  {
    id: "5",
    name: "Sanctuary Gift Voucher",
    subtitle: "Flexible Redemption",
    price: 150,
    image: "/voucher.png",
    status: "live",
    views: "3.1k",
    orders: 210,
    rating: 4.9,
    category: "vouchers",
  },
];

export const DASHBOARD_ACTIVITIES: DashboardActivity[] = [
  {
    id: "1",
    type: "order",
    title: "New Order #8921",
    meta: "2 minutes ago • Midnight Velvet Hamper",
    value: "+$320.00",
  },
  {
    id: "2",
    type: "review",
    title: "5-Star Review Received",
    meta: "1 hour ago • Julian M.",
  },
];

export const DASHBOARD_USER = {
  name: "Elena Rossi",
  role: "Seller",
  initials: "ER",
};

export const REVENUE_INSIGHT = {
  amount: 24840,
  label: "This month's earnings",
  targetPercent: 82,
};
