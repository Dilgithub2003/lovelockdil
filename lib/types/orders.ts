export type OrderState = "pending" | "paid" | "delivered";

export type OrderProductType = "gift" | "experience" | "voucher";

export type Order = {
  id: string;
  customerName: string;
  customerEmail: string;
  customerInitials: string;
  date: string;
  productName: string;
  sku: string;
  productType: OrderProductType;
  state: OrderState;
  amount: number;
};

export type FulfillmentStepStatus = "completed" | "current" | "upcoming";

export type FulfillmentStep = {
  id: string;
  label: string;
  sublabel: string;
  status: FulfillmentStepStatus;
  icon: "check" | "truck" | "home";
};

export type OrderProductSpec = {
  label: string;
  value: string;
};

export type OrderDetail = Order & {
  displayId: string;
  customerPhone: string;
  customerMembership: string;
  shippingAddress: string[];
  paymentMethod: string;
  transactionId: string;
  productImage: string;
  productNote: string;
  specs: OrderProductSpec[];
  quantity: number;
  subtotal: number;
  shipping: number | "free";
  tax: number;
  total: number;
  timeline: FulfillmentStep[];
};

export type OrderStateFilter = "all" | OrderState;

export type OrderProductTypeFilter = "all" | OrderProductType;

export type OrderDateRange = "last_7_days" | "last_30_days" | "last_90_days" | "all_time";
