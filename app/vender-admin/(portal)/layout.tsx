import { VenderAdminPortalShell } from "@/components/vender-admin/layout/VenderAdminPortalShell";

export default function VenderAdminPortalLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <VenderAdminPortalShell>{children}</VenderAdminPortalShell>;
}
