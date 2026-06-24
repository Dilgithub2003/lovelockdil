import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { UserDetail } from "@/components/super-admin/users/UserDetail";
import { getSuperAdminUserDetail } from "@/lib/super-admin-user-detail";

type UserDetailPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: UserDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const user = getSuperAdminUserDetail(id);

  return {
    title: user ? `${user.name} | User Management` : "User Not Found",
    description: user
      ? `Manage sanctuary member ${user.name}.`
      : "Sanctuary member not found.",
  };
}

export default async function SuperAdminUserDetailPage({ params }: UserDetailPageProps) {
  const { id } = await params;
  const user = getSuperAdminUserDetail(id);

  if (!user || user.role !== "general_user") {
    notFound();
  }

  return <UserDetail user={user} />;
}
