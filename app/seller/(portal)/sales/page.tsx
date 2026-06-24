import type { Metadata } from "next";
import { OrderManagement } from "@/components/dashboard/OrderManagement";

export const metadata: Metadata = {
  title: "Order Management",
  description: "Manage and track Love Lock vendor orders.",
};

export default function SalesPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-8 md:px-10 md:py-10">
      <OrderManagement />
    </div>
  );
}
