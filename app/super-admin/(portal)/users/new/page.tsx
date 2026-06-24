import type { Metadata } from "next";
import { CreateMember } from "@/components/super-admin/users/CreateMember";

export const metadata: Metadata = {
  title: "Create New Member",
  description: "Add a new sanctuary member to the Love Lock admin portal.",
};

export default function SuperAdminCreateMemberPage() {
  return <CreateMember />;
}
