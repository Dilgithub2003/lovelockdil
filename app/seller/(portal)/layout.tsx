import { DashboardShell } from "@/components/dashboard/DashboardShell";

export default function SellerPortalLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <DashboardShell>{children}</DashboardShell>;
}
