"use client";

import { usePathname } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export function VendorChrome({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isLoginPage = pathname === "/login";

  return (
    <div className="flex min-h-screen flex-col bg-ll-bg">
      <Header
        actionLabel={isLoginPage ? "Become a Partner" : "Already have account"}
        actionHref={isLoginPage ? "/register" : "/login"}
      />
      <main className="flex flex-1 flex-col">{children}</main>
      <Footer />
    </div>
  );
}
