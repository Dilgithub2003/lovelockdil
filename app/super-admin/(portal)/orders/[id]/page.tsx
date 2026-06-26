import type { Metadata } from "next";
import { SuperAdminOrderDetailView } from "@/components/super-admin/orders/SuperAdminOrderDetailView";
import { getSuperAdminOrderDetailById } from "@/lib/utils/super-admin-order-mapper";

type SuperAdminOrderDetailPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: SuperAdminOrderDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const order = getSuperAdminOrderDetailById(id);

  return {
    title: order ? `Order Details · ${order.displayId}` : "Order Details",
    description: order
      ? `View order details for ${order.customerName}.`
      : "Order details",
  };
}

export default async function SuperAdminOrderDetailPage({
  params,
}: SuperAdminOrderDetailPageProps) {
  const { id } = await params;

  return <SuperAdminOrderDetailView orderId={id} />;
}
