import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VenderAdminProductDetailEditor } from "@/components/vender-admin/products/VenderAdminProductDetailEditor";
import { getVenderAdminVendorAccount } from "@/lib/constants/vender-admin-vendor-products";
import { getVenderAdminProductById } from "@/lib/utils/vender-admin-product-mapper";

type VenderAdminVendorProductDetailPageProps = {
  params: Promise<{ id: string; productId: string }>;
};

export async function generateMetadata({
  params,
}: VenderAdminVendorProductDetailPageProps): Promise<Metadata> {
  const { id, productId } = await params;
  const product = getVenderAdminProductById(id, productId);
  const vendor = getVenderAdminVendorAccount(id);

  return {
    title: product ? `${product.name} | ${vendor?.storefrontName ?? "Vendor"}` : "Product Not Found",
    description: product
      ? `View and edit ${product.name} for ${vendor?.storefrontName ?? "vendor"}.`
      : "Product not found.",
  };
}

export default async function VenderAdminVendorProductDetailPage({
  params,
}: VenderAdminVendorProductDetailPageProps) {
  const { id, productId } = await params;
  const product = getVenderAdminProductById(id, productId);
  const vendor = getVenderAdminVendorAccount(id);

  if (!product || !vendor) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl">
      <VenderAdminProductDetailEditor vendorId={id} productId={productId} />
    </div>
  );
}
