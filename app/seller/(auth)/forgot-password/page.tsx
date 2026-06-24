import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/components/vendor/ForgotPasswordForm";

export const metadata: Metadata = {
  title: "Forgot Password",
  description: "Request a password reset link for your Love Lock vendor account.",
};

export default function ForgotPasswordPage() {
  return (
    <section className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center p-8 md:p-10">
      <div className="mb-8 text-center md:mb-10">
        <h1 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
          Forgot Password
        </h1>
        <p className="mt-3 text-sm text-ll-text-muted md:text-base">
          Enter your email and we&apos;ll send you a verification link to reset
          your password.
        </p>
      </div>

      <ForgotPasswordForm />
    </section>
  );
}
