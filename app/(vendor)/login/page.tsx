import type { Metadata } from "next";
import { VendorLoginForm } from "@/components/vendor/VendorLoginForm";

export const metadata: Metadata = {
  title: "Vendor Login",
  description: "Sign in to your Love Lock vendor account.",
};

export default function VendorLoginPage() {
  return (
    <section className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center p-8 md:p-10">
      <div className="mb-8 text-center md:mb-10">
        <h1 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
          Vender Login
        </h1>
        <p className="mt-3 text-sm text-ll-text-muted md:text-base">
          Welcome back to the Sanctuary.
        </p>
      </div>

      <VendorLoginForm />
    </section>
  );
}
