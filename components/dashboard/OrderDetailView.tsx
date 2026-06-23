"use client";

import { notFound } from "next/navigation";
import { FulfillmentTimeline } from "@/components/dashboard/FulfillmentTimeline";
import { OrderCustomerSidebar } from "@/components/dashboard/OrderCustomerSidebar";
import { OrderDetailHeader } from "@/components/dashboard/OrderDetailHeader";
import { OrderSummaryCard } from "@/components/dashboard/OrderSummaryCard";
import { getOrderDetailById } from "@/lib/utils/order-mapper";

type OrderDetailViewProps = {
  orderId: string;
};

export function OrderDetailView({ orderId }: OrderDetailViewProps) {
  const order = getOrderDetailById(orderId);
  if (!order) notFound();

  return (
    <div className="flex flex-col gap-6">

        
      <OrderDetailHeader displayId={order.displayId} />

      <FulfillmentTimeline steps={order.timeline} />


      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[320px_1fr]">
        <OrderCustomerSidebar order={order} />
        <OrderSummaryCard order={order} />
      </div>

    </div>
  );
}
