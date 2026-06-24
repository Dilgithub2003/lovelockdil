import { SuperAdminFooter } from "@/components/super-admin/layout/SuperAdminFooter";
import { SuperAdminHeader } from "@/components/super-admin/layout/SuperAdminHeader";

export function SuperAdminAuthShell({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen flex-col bg-ll-bg">
      <SuperAdminHeader />
      <main className="flex flex-1 flex-col">{children}</main>
      <SuperAdminFooter />
    </div>
  );
}
