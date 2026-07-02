import type { Metadata } from "next";
import { VenderAdminLoginForm } from "@/components/vender-admin/auth/VenderAdminLoginForm";

export const metadata: Metadata = {
  title: "Vendor Admin Login",
  description: "Sign in to the Love Lock vendor admin console.",
};

export default function VenderAdminLoginPage() {
  return (
    <section className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center p-8 md:p-10">
      <div className="mb-8 text-center md:mb-10">
        <h1 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
          Vendor Admin Login
        </h1>
        <p className="mt-3 text-sm text-ll-text-muted md:text-base">
          Secure access to your vendor sanctuary dashboard.
        </p>
      </div>

      <VenderAdminLoginForm />
    </section>
  );
}
