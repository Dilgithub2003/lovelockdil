import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VendorAccountDetail } from "@/components/super-admin/vendors/VendorAccountDetail";
import { getSuperAdminVendorAccount } from "@/lib/constants/super-admin-vendor-products";

type VendorProductsPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: VendorProductsPageProps): Promise<Metadata> {
  const { id } = await params;
  const vendor = getSuperAdminVendorAccount(id);

  if (!vendor) {
    return { title: "Vendor Account Not Found" };
  }

  return {
    title: `${vendor.storefrontName} | Vendor Account`,
    description: `Manage vendor account and products for ${vendor.storefrontName}.`,
  };
}

export default async function SuperAdminVendorProductsPage({ params }: VendorProductsPageProps) {
  const { id } = await params;
  const vendor = getSuperAdminVendorAccount(id);

  if (!vendor) {
    notFound();
  }

  return <VendorAccountDetail vendor={vendor} />;
}
