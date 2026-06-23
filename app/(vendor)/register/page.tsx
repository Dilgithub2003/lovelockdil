import type { Metadata } from "next";
import { VendorRegistrationForm } from "@/components/vendor/VendorRegistrationForm";

export const metadata: Metadata = {
  title: "Seller Account Registration",
  description:
    "Apply for a Love Lock seller account and join the Love Lock Sanctuary.",
};

export default function VendorRegisterPage() {
  return (
    <section className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-6 py-10 md:px-10 md:py-14">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
          Love Lock Seller Account
        </h1>
        <p className="mt-3 text-sm text-ll-text-muted md:text-base">
          Step into the Love Lock Sanctuary. Tell us about your brand.
        </p>
      </div>

      <VendorRegistrationForm />
    </section>
  );
}
