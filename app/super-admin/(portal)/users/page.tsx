import type { Metadata } from "next";
import { UserManagement } from "@/components/super-admin/users/UserManagement";

export const metadata: Metadata = {
  title: "User Management",
  description: "Manage sanctuary members, roles, and access permissions.",
};

export default function SuperAdminUsersPage() {
  return <UserManagement />;
}
