import { SuperAdminFooter } from "@/components/super-admin/layout/SuperAdminFooter";
import { SuperAdminSidebar } from "@/components/super-admin/layout/SuperAdminSidebar";
import { SuperAdminTopBar } from "@/components/super-admin/layout/SuperAdminTopBar";

export function SuperAdminPortalShell({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen flex-col bg-ll-bg">
      <div className="flex min-h-0 flex-1">
        <SuperAdminSidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <SuperAdminTopBar />
          <main className="flex-1 overflow-auto px-6 py-6 md:px-8 md:py-8">
            {children}
          </main>
        </div>
      </div>
      <SuperAdminFooter />
    </div>
  );
}
