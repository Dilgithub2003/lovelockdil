import type { Metadata } from "next";
import { ResetPasswordForm } from "@/components/vendor/ResetPasswordForm";

export const metadata: Metadata = {
  title: "Reset Password",
  description: "Set a new password for your Love Lock vendor account.",
};

type ResetPasswordPageProps = {
  searchParams: Promise<{ token?: string }>;
};

export default async function ResetPasswordPage({
  searchParams,
}: ResetPasswordPageProps) {
  const { token } = await searchParams;

  return (
    <section className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center p-8 md:p-10">
      <div className="mb-8 text-center md:mb-10">
        <h1 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
          Reset Password
        </h1>
        <p className="mt-3 text-sm text-ll-text-muted md:text-base">
          Enter your new password below to regain access to your account.
        </p>
      </div>

      <ResetPasswordForm token={token} />
    </section>
  );
}
