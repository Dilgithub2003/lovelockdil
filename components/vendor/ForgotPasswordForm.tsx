"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import { IconInput, MailIcon } from "@/components/ui/IconInput";
import type { ForgotPasswordFormData } from "@/lib/types/auth";
import { SELLER_ROUTES } from "@/lib/constants/seller-routes";

const initialFormData: ForgotPasswordFormData = {
  email: "",
};

export function ForgotPasswordForm() {
  const [formData, setFormData] =
    useState<ForgotPasswordFormData>(initialFormData);
  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: connect to forgot password API
    console.log("Forgot password submitted:", formData);
    setIsSubmitted(true);
  }

  if (isSubmitted) {
    return (
      <div className="flex flex-col items-center gap-4 text-center">
        <p className="text-sm leading-relaxed text-ll-text-muted">
          If an account exists for{" "}
          <span className="text-white">{formData.email}</span>, we&apos;ve sent a
          verification link to reset your password.
        </p>
        <Link
          href={SELLER_ROUTES.login}
          className="text-sm text-ll-label transition-opacity hover:opacity-80"
        >
          Back to login
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-6">
      <FormField label="Email Address" htmlFor="email">
        <IconInput
          id="email"
          name="email"
          type="email"
          icon={<MailIcon />}
          placeholder="partner@lovelock.com"
          autoComplete="email"
          required
          value={formData.email}
          onChange={(event) =>
            setFormData({ email: event.target.value })
          }
        />
      </FormField>

      <div className="mt-2 flex flex-col items-center gap-4">
        <Button type="submit" fullWidth className="normal-case tracking-normal">
          Send Verification Link
        </Button>

        <p className="text-center text-sm text-ll-text-muted">
          Remember your password?{" "}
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
