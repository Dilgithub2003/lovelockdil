import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VenderAdminVendorAccountDetail } from "@/components/vender-admin/vendors/VenderAdminVendorAccountDetail";
import { getVenderAdminVendorAccount } from "@/lib/constants/vender-admin-vendor-products";

type VenderAdminVendorProductsPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: VenderAdminVendorProductsPageProps): Promise<Metadata> {
  const { id } = await params;
  const vendor = getVenderAdminVendorAccount(id);

  if (!vendor) {
    return { title: "Vendor Account Not Found" };
  }

  return {
    title: `${vendor.storefrontName} | Vendor Account`,
    description: `Manage vendor account and products for ${vendor.storefrontName}.`,
  };
}

export default async function VenderAdminVendorProductsPage({
  params,
}: VenderAdminVendorProductsPageProps) {
  const { id } = await params;
  const vendor = getVenderAdminVendorAccount(id);

  if (!vendor) {
    notFound();
  }

  return <VenderAdminVendorAccountDetail vendor={vendor} />;
}
