import type { Metadata } from "next";
import { TransactionLedger } from "@/components/super-admin/transactions/TransactionLedger";

export const metadata: Metadata = {
  title: "Transaction Ledger",
  description: "View and manage sanctuary transaction logs.",
};

export default function SuperAdminTransactionsPage() {
  return <TransactionLedger />;
}
