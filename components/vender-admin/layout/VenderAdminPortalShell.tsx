import { VenderAdminFooter } from "@/components/vender-admin/layout/VenderAdminFooter";
import { VenderAdminSidebar } from "@/components/vender-admin/layout/VenderAdminSidebar";
import { VenderAdminTopBar } from "@/components/vender-admin/layout/VenderAdminTopBar";

export function VenderAdminPortalShell({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen flex-col bg-ll-bg">
      <div className="flex min-h-0 flex-1">
        <VenderAdminSidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <VenderAdminTopBar />
          <main className="flex-1 overflow-auto px-6 py-6 md:px-8 md:py-8">{children}</main>
        </div>
      </div>
      <VenderAdminFooter />
    </div>
  );
}
