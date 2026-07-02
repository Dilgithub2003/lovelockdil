import { VenderAdminFooter } from "@/components/vender-admin/layout/VenderAdminFooter";
import { VenderAdminHeader } from "@/components/vender-admin/layout/VenderAdminHeader";

export function VenderAdminAuthShell({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen flex-col bg-ll-bg">
      <VenderAdminHeader />
      <main className="flex flex-1 flex-col">{children}</main>
      <VenderAdminFooter />
    </div>
  );
}
