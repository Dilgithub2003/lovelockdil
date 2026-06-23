import type { Metadata } from "next";
import { DashboardHero } from "@/components/dashboard/DashboardHero";
import { ProductsSection } from "@/components/dashboard/ProductsSection";
import { RecentActivity } from "@/components/dashboard/RecentActivity";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Love Lock vendor seller dashboard.",
};

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-6 py-8 md:px-10 md:py-10">
      <DashboardHero />
      <ProductsSection />
      <RecentActivity />
    </div>
  );
}
