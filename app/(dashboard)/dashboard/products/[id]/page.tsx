import type { Metadata } from "next";
import { ProductDetailEditor } from "@/components/dashboard/ProductDetailEditor";
import { getProductById } from "@/lib/utils/product-mapper";

type ProductDetailPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);
  return {
    title: product ? product.name : "Product Details",
    description: product
      ? `View and edit ${product.name} in your Love Lock seller dashboard.`
      : "Product details",
  };
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { id } = await params;

  return (
    <div className="mx-auto max-w-7xl px-6 py-8 md:px-10 md:py-10">
      <ProductDetailEditor productId={id} />
    </div>
  );
}
