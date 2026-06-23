import type { Metadata } from "next";
import { VaultPage } from "@/components/dashboard/VaultPage";

export const metadata: Metadata = {
  title: "The Vault",
  description: "Secure asset overview and transaction history for Love Lock sellers.",
};

export default function TransactionsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-8 md:px-10 md:py-10">
      <VaultPage />
    </div>
  );
}
