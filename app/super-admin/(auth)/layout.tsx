import { SuperAdminAuthShell } from "@/components/super-admin/layout/SuperAdminAuthShell";

export default function SuperAdminAuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <SuperAdminAuthShell>{children}</SuperAdminAuthShell>;
}
