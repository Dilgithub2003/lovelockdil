import type { Metadata } from "next";
import { WithdrawPage } from "@/components/dashboard/WithdrawPage";

export const metadata: Metadata = {
  title: "Cash Withdraw",
  description: "Request a withdrawal from your Love Lock shared vault.",
};

export default function WithdrawRoutePage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-8 md:px-10 md:py-10">
      <WithdrawPage />
    </div>
  );
}
