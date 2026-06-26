"use client";

import { notFound } from "next/navigation";
import { SuperAdminOrderCustomerProfile } from "@/components/super-admin/orders/SuperAdminOrderCustomerProfile";
import { SuperAdminOrderDetailHeader } from "@/components/super-admin/orders/SuperAdminOrderDetailHeader";
import { SuperAdminOrderFulfillmentTimeline } from "@/components/super-admin/orders/SuperAdminOrderFulfillmentTimeline";
import { SuperAdminOrderIdentifierCard } from "@/components/super-admin/orders/SuperAdminOrderIdentifierCard";
import { SuperAdminOrderPaymentStatus } from "@/components/super-admin/orders/SuperAdminOrderPaymentStatus";
import { SuperAdminOrderSummaryCard } from "@/components/super-admin/orders/SuperAdminOrderSummaryCard";
import { getSuperAdminOrderDetailById } from "@/lib/utils/super-admin-order-mapper";

type SuperAdminOrderDetailViewProps = {
  orderId: string;
};

export function SuperAdminOrderDetailView({ orderId }: SuperAdminOrderDetailViewProps) {
  const order = getSuperAdminOrderDetailById(orderId);
  if (!order) notFound();

  return (
    <div className="flex flex-col gap-6">
      <SuperAdminOrderDetailHeader displayId={order.displayId} />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3 xl:gap-6">
        <SuperAdminOrderCustomerProfile order={order} />
        <SuperAdminOrderIdentifierCard order={order} />
        <SuperAdminOrderPaymentStatus order={order} />
      </div>

      <SuperAdminOrderSummaryCard order={order} />
      <SuperAdminOrderFulfillmentTimeline steps={order.timeline} />
    </div>
  );
}
