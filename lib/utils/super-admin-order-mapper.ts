import { SUPER_ADMIN_ORDERS } from "@/lib/constants/super-admin-orders";
import type {
  SuperAdminFulfillmentStep,
  SuperAdminOrder,
  SuperAdminOrderDetail,
  SuperAdminOrderProductType,
  SuperAdminOrderState,
} from "@/lib/types/super-admin-orders";

const PRODUCT_IMAGES: Record<SuperAdminOrderProductType, string> = {
  gift: "/gift.png",
  experience: "/experiece.png",
  voucher: "/voucher.png",
};

function formatDisplayId(id: string) {
  const suffix = id.replace("ORD-", "");
  return `#GS-99${suffix}-X`;
}

function buildSpecs(order: SuperAdminOrder): SuperAdminOrderDetail["specs"] {
  if (order.productType === "gift") {
    return [
      { label: "Color", value: "Midnight Plum" },
      { label: "Size", value: "EU 38 / US 6" },
      { label: "Quantity", value: "01" },
    ];
  }

  if (order.productType === "experience") {
    return [
      { label: "Duration", value: "2 Hours" },
      { label: "Capacity", value: "2 Guests" },
      { label: "Quantity", value: "01" },
    ];
  }

  return [
    { label: "Face Value", value: `$${order.amount}` },
    { label: "Expiry", value: "1 Year" },
    { label: "Quantity", value: "01" },
  ];
}

function buildProductNote(order: SuperAdminOrder) {
  if (order.productType === "gift") {
    return "Handcrafted from 100% mulberry silk with reinforced seams.";
  }
  if (order.productType === "experience") {
    return "Curated experience with concierge coordination included.";
  }
  return "Digital voucher issued instantly upon payment confirmation.";
}

function addDays(date: string, days: number) {
  const next = new Date(`${date}T12:00:00`);
  next.setDate(next.getDate() + days);
  return next.toISOString().slice(0, 10);
}

function formatTimelineDate(date: string, time?: string, estimated = false) {
  const formatted = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(new Date(`${date}T12:00:00`));

  if (estimated) return `Estimated ${formatted}`;
  if (time) return `${formatted}, ${time}`;
  return formatted;
}

function buildTimeline(order: SuperAdminOrder): SuperAdminFulfillmentStep[] {
  const orderedDate = formatTimelineDate(order.date, "09:12");
  const paidDate = formatTimelineDate(order.date, "09:14");
  const processDate = formatTimelineDate(addDays(order.date, 1), "14:30");
  const dispatchEstimate = formatTimelineDate(addDays(order.date, 4), undefined, true);
  const deliveredDate = formatTimelineDate(addDays(order.date, 6), "11:20");

  const stepTemplates: Omit<SuperAdminFulfillmentStep, "status" | "sublabel">[] = [
    { id: "ordered", label: "Ordered", icon: "check" },
    { id: "paid", label: "Paid", icon: "check" },
    {
      id: "processing",
      label: order.productType === "gift" ? "Tailoring" : "Processing",
      icon: "check",
    },
    { id: "dispatch", label: "Dispatch", icon: "truck" },
    { id: "delivered", label: "Delivered", icon: "home" },
  ];

  const sublabels = [orderedDate, paidDate, processDate, dispatchEstimate, deliveredDate];

  const activeIndex =
    order.state === "delivered" ? 4 : order.state === "paid" ? 2 : 1;

  return stepTemplates.map((step, index) => {
    let status: SuperAdminFulfillmentStep["status"] = "upcoming";
    if (index < activeIndex) status = "completed";
    else if (index === activeIndex) status = "current";

    if (order.state === "delivered") {
      status = "completed";
    }

    let sublabel = sublabels[index] ?? "--";
    if (order.state === "pending" && step.id === "paid") {
      sublabel = "Awaiting payment";
    }
    if (order.state !== "delivered" && step.id === "delivered") {
      sublabel = "--";
    }

    return { ...step, status, sublabel };
  });
}

function calculateTotals(amount: number) {
  const subtotal = amount;
  const shipping: number | "free" = subtotal >= 500 ? "free" : 25;
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const shippingCost = shipping === "free" ? 0 : shipping;
  const total = subtotal + tax + shippingCost;

  return { subtotal, shipping, tax, total };
}

export function getSuperAdminOrderById(id: string): SuperAdminOrder | undefined {
  return SUPER_ADMIN_ORDERS.find((order) => order.id === id);
}

export function superAdminOrderToDetail(order: SuperAdminOrder): SuperAdminOrderDetail {
  const totals = calculateTotals(order.amount);

  return {
    ...order,
    displayId: formatDisplayId(order.id),
    customerPhone: "+1 234 567 890",
    customerMembership: "Platinum Member",
    shippingAddress: [
      "123 Gilded Lane,",
      "Sanctuary Heights,",
      "CH 90210, United Sanctuary",
    ],
    paymentMethod: "Love Lock Fund",
    transactionId: `TXN-${order.id.replace("ORD-", "")}9910`,
    productImage: PRODUCT_IMAGES[order.productType],
    productNote: buildProductNote(order),
    specs: buildSpecs(order),
    quantity: 1,
    ...totals,
    timeline: buildTimeline(order),
  };
}

export function getSuperAdminOrderDetailById(id: string): SuperAdminOrderDetail | undefined {
  const order = getSuperAdminOrderById(id);
  if (!order) return undefined;
  return superAdminOrderToDetail(order);
}

export function getSuperAdminOrderStatusLabel(state: SuperAdminOrderState) {
  if (state === "delivered") return "COMPLETED";
  if (state === "paid") return "PAID";
  return "PROCESSING";
}
