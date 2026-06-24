import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SuperAdminProductDetailEditor } from "@/components/super-admin/products/SuperAdminProductDetailEditor";
import { getSuperAdminVendorAccount } from "@/lib/constants/super-admin-vendor-products";
import { getSuperAdminProductById } from "@/lib/utils/super-admin-product-mapper";

type SuperAdminVendorProductDetailPageProps = {
  params: Promise<{ id: string; productId: string }>;
};

export async function generateMetadata({
  params,
}: SuperAdminVendorProductDetailPageProps): Promise<Metadata> {
  const { id, productId } = await params;
  const product = getSuperAdminProductById(id, productId);
  const vendor = getSuperAdminVendorAccount(id);

  return {
    title: product ? `${product.name} | ${vendor?.storefrontName ?? "Vendor"}` : "Product Not Found",
    description: product
      ? `View and edit ${product.name} for ${vendor?.storefrontName ?? "vendor"}.`
      : "Product not found.",
  };
}

export default async function SuperAdminVendorProductDetailPage({
  params,
}: SuperAdminVendorProductDetailPageProps) {
  const { id, productId } = await params;
  const product = getSuperAdminProductById(id, productId);
  const vendor = getSuperAdminVendorAccount(id);

  if (!product || !vendor) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl">
      <SuperAdminProductDetailEditor vendorId={id} productId={productId} />
    </div>
  );
}
