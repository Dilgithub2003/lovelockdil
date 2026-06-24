import { SuperAdminPortalShell } from "@/components/super-admin/layout/SuperAdminPortalShell";

export default function SuperAdminPortalLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <SuperAdminPortalShell>{children}</SuperAdminPortalShell>;
}
