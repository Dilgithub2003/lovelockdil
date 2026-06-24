"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import { PasswordInput } from "@/components/ui/PasswordInput";
import type { ResetPasswordFormData } from "@/lib/types/auth";
import { SELLER_ROUTES } from "@/lib/constants/seller-routes";

const initialFormData: ResetPasswordFormData = {
  password: "",
  confirmPassword: "",
};

type ResetPasswordFormProps = {
  token?: string;
};

export function ResetPasswordForm({ token }: ResetPasswordFormProps) {
  const router = useRouter();
  const [formData, setFormData] =
    useState<ResetPasswordFormData>(initialFormData);
  const [error, setError] = useState<string | null>(null);

  function handleChange(field: keyof ResetPasswordFormData, value: string) {
    setFormData((current) => ({ ...current, [field]: value }));
    setError(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!token) {
      setError("Invalid or expired reset link.");
      return;
    }

    // TODO: connect to reset password API
    console.log("Reset password submitted:", { token, password: formData.password });
    router.push(SELLER_ROUTES.login);
  }

  if (!token) {
    return (
      <div className="flex flex-col items-center gap-4 text-center">
        <p className="text-sm leading-relaxed text-ll-text-muted">
          This password reset link is invalid or has expired.
        </p>
        <Link
          href={SELLER_ROUTES.forgotPassword}
          className="text-sm text-ll-label transition-opacity hover:opacity-80"
        >
          Request a new link
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-6">
      <FormField label="New Password" htmlFor="password">
        <PasswordInput
          id="password"
          name="password"
          placeholder="••••••••••"
          autoComplete="new-password"
          minLength={8}
          required
          value={formData.password}
          onChange={(event) => handleChange("password", event.target.value)}
        />
      </FormField>

      <FormField label="Confirm Password" htmlFor="confirmPassword">
        <PasswordInput
          id="confirmPassword"
          name="confirmPassword"
          placeholder="••••••••••"
          autoComplete="new-password"
          minLength={8}
          required
          value={formData.confirmPassword}
          onChange={(event) =>
            handleChange("confirmPassword", event.target.value)
          }
        />
      </FormField>

      {error ? (
        <p className="text-center text-sm text-red-400">{error}</p>
      ) : null}

      <div className="mt-2 flex flex-col items-center gap-4">
        <Button type="submit" fullWidth className="normal-case tracking-normal">
          Reset Password
        </Button>

        <p className="text-center text-sm text-ll-text-muted">
          <Link
            href={SELLER_ROUTES.login}
            className="text-ll-label transition-opacity hover:opacity-80"
          >
            Back to login
          </Link>
        </p>
      </div>
    </form>
  );
}
