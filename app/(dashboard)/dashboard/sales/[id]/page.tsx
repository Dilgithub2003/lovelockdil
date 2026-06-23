import type { Metadata } from "next";
import { OrderDetailView } from "@/components/dashboard/OrderDetailView";
import { getOrderDetailById } from "@/lib/utils/order-mapper";

type OrderDetailPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: OrderDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const order = getOrderDetailById(id);

  return {
    title: order ? `Sale Details · ${order.displayId}` : "Sale Details",
    description: order
      ? `View order details for ${order.customerName}.`
      : "Order details",
  };
}

export default async function OrderDetailPage({ params }: OrderDetailPageProps) {
  const { id } = await params;

  return (
    <div className="mx-auto max-w-7xl px-6 py-8 md:px-10 md:py-10">
      <OrderDetailView orderId={id} />
    </div>
  );
}
