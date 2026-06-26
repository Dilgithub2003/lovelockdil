export type SuperAdminOrderState = "pending" | "paid" | "delivered";

export type SuperAdminOrderProductType = "gift" | "experience" | "voucher";

export type SuperAdminOrder = {
  id: string;
  customerName: string;
  customerEmail: string;
  customerInitials: string;
  date: string;
  productName: string;
  sku: string;
  productType: SuperAdminOrderProductType;
  state: SuperAdminOrderState;
  amount: number;
  vendorName: string;
};

export type SuperAdminFulfillmentStepStatus = "completed" | "current" | "upcoming";

export type SuperAdminFulfillmentStep = {
  id: string;
  label: string;
  sublabel: string;
  status: SuperAdminFulfillmentStepStatus;
  icon: "check" | "truck" | "home";
};

export type SuperAdminOrderProductSpec = {
  label: string;
  value: string;
};

export type SuperAdminOrderDetail = SuperAdminOrder & {
  displayId: string;
  customerPhone: string;
  customerMembership: string;
  shippingAddress: string[];
  paymentMethod: string;
  transactionId: string;
  productImage: string;
  productNote: string;
  specs: SuperAdminOrderProductSpec[];
  quantity: number;
  subtotal: number;
  shipping: number | "free";
  tax: number;
  total: number;
  timeline: SuperAdminFulfillmentStep[];
};

export type SuperAdminOrderStateFilter = "all" | SuperAdminOrderState;

export type SuperAdminOrderProductTypeFilter = "all" | SuperAdminOrderProductType;

export type SuperAdminOrderDateRange =
  | "last_7_days"
  | "last_30_days"
  | "last_90_days"
  | "all_time";
