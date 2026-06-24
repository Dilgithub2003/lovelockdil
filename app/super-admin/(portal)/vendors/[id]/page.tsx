import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { UserDetail } from "@/components/super-admin/users/UserDetail";
import { getSuperAdminUserDetail } from "@/lib/super-admin-user-detail";

type VendorDetailPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: VendorDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const vendor = getSuperAdminUserDetail(id);

  if (!vendor || vendor.role !== "vendor") {
    return { title: "Vendor Not Found" };
  }

  return {
    title: `${vendor.name} | Vendor Management`,
    description: `Manage sanctuary vendor ${vendor.name}.`,
  };
}

export default async function SuperAdminVendorDetailPage({ params }: VendorDetailPageProps) {
  const { id } = await params;
  const vendor = getSuperAdminUserDetail(id);

  if (!vendor || vendor.role !== "vendor") {
    notFound();
  }

  return <UserDetail user={vendor} backHref="/super-admin/vendors" backLabel="Vendor Management" />;
}
