import type { Metadata } from "next";
import { ProfilePage } from "@/components/dashboard/ProfilePage";

export const metadata: Metadata = {
  title: "Profile",
  description: "View and manage your Love Lock seller profile.",
};

export default function DashboardProfilePage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-8 md:px-10 md:py-10">
      <ProfilePage />
    </div>
  );
}
