import type { Metadata } from "next";
import { VenderAdminCreateMember } from "@/components/vender-admin/users/VenderAdminCreateMember";

export const metadata: Metadata = {
  title: "Add New Vendor",
  description: "Add a new sanctuary vendor to the Love Lock vendor admin portal.",
};

export default function VenderAdminCreateVendorPage() {
  return <VenderAdminCreateMember />;
}
