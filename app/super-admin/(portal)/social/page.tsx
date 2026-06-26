import type { Metadata } from "next";
import { SocialPostManagement } from "@/components/super-admin/social/SocialPostManagement";

export const metadata: Metadata = {
  title: "Community Post Management",
  description: "Monitor and moderate Love Lock sanctuary social posts.",
};

export default function SuperAdminSocialPage() {
  return <SocialPostManagement />;
}
