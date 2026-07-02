import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VenderAdminUserDetail } from "@/components/vender-admin/users/VenderAdminUserDetail";
import { VENDER_ADMIN_ROUTES } from "@/lib/constants/vender-admin-routes";
import { getVenderAdminUserDetail } from "@/lib/vender-admin-user-detail";

type VenderAdminVendorDetailPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: VenderAdminVendorDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const vendor = getVenderAdminUserDetail(id);

  if (!vendor || vendor.role !== "vendor") {
    return { title: "Vendor Not Found" };
  }

  return {
    title: `${vendor.name} | Vendor Management`,
    description: `Manage sanctuary vendor ${vendor.name}.`,
  };
}

export default async function VenderAdminVendorDetailPage({
  params,
}: VenderAdminVendorDetailPageProps) {
  const { id } = await params;
  const vendor = getVenderAdminUserDetail(id);

  if (!vendor || vendor.role !== "vendor") {
    notFound();
  }

  return (
    <VenderAdminUserDetail
      user={vendor}
      backHref={VENDER_ADMIN_ROUTES.vendors}
      backLabel="Vendor Management"
    />
  );
}
