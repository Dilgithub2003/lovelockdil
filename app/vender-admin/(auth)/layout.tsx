import { VenderAdminAuthShell } from "@/components/vender-admin/layout/VenderAdminAuthShell";

export default function VenderAdminAuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <VenderAdminAuthShell>{children}</VenderAdminAuthShell>;
}
