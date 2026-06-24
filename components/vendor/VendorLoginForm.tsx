"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import { IconInput, LockIcon, MailIcon } from "@/components/ui/IconInput";
import type { VendorLoginFormData } from "@/lib/types/vendor";
import { SELLER_ROUTES } from "@/lib/constants/seller-routes";

const initialFormData: VendorLoginFormData = {
  email: "",
  password: "",
};

export function VendorLoginForm() {
  const [formData, setFormData] = useState<VendorLoginFormData>(initialFormData);

  function handleChange(field: keyof VendorLoginFormData, value: string) {
    setFormData((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: connect to vendor login API
    console.log("Vendor login submitted:", formData);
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
          onChange={(event) => handleChange("email", event.target.value)}
        />
      </FormField>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-4">
          <label
            htmlFor="password"
            className="text-xs font-medium tracking-wider text-ll-label uppercase"
          >
            Password
          </label>
          <Link
            href={SELLER_ROUTES.forgotPassword}
            className="text-xs font-medium tracking-wider text-ll-text-muted uppercase transition-opacity hover:opacity-80"
          >
            Forgot password?
          </Link>
        </div>
        <IconInput
          id="password"
          name="password"
          type="password"
          icon={<LockIcon />}
          placeholder="••••••••••"
          autoComplete="current-password"
          required
          value={formData.password}
          onChange={(event) => handleChange("password", event.target.value)}
        />
      </div>

      <div className="mt-2 flex flex-col items-center gap-4">
        <Button type="submit" fullWidth className="normal-case tracking-normal">
          Log In →
        </Button>

        <p className="text-center text-sm text-ll-text-muted">
          Need an account?{" "}
          <Link
            href={SELLER_ROUTES.register}
            className="text-ll-label transition-opacity hover:opacity-80"
          >
            Register your business
          </Link>
        </p>
      </div>
    </form>
  );
}
