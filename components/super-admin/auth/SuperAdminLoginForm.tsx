"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { SuperAdminButton } from "@/components/super-admin/ui/SuperAdminButton";
import { SuperAdminFormField } from "@/components/super-admin/ui/SuperAdminFormField";
import {
  LockIcon,
  MailIcon,
  SuperAdminIconInput,
} from "@/components/super-admin/ui/SuperAdminIconInput";
import { SUPER_ADMIN_ROUTES } from "@/lib/constants/super-admin-routes";
import type { SuperAdminLoginFormData } from "@/lib/types/super-admin";

const initialFormData: SuperAdminLoginFormData = {
  email: "",
  password: "",
};

export function SuperAdminLoginForm() {
  const router = useRouter();
  const [formData, setFormData] = useState<SuperAdminLoginFormData>(initialFormData);

  function handleChange(field: keyof SuperAdminLoginFormData, value: string) {
    setFormData((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: connect to vendor admin login API
    router.push(SUPER_ADMIN_ROUTES.home);
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-6">
      <SuperAdminFormField label="Email Address" htmlFor="admin-email">
        <SuperAdminIconInput
          id="admin-email"
          name="email"
          type="email"
          icon={<MailIcon />}
          placeholder="admin@lovelock.com"
          autoComplete="email"
          required
          value={formData.email}
          onChange={(event) => handleChange("email", event.target.value)}
        />
      </SuperAdminFormField>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-4">
          <label
            htmlFor="admin-password"
            className="text-xs font-medium tracking-wider text-ll-label uppercase"
          >
            Password
          </label>
          <Link
            href={`${SUPER_ADMIN_ROUTES.login}?forgot=1`}
            className="text-xs font-medium tracking-wider text-ll-text-muted uppercase transition-opacity hover:opacity-80"
          >
            Forgot password?
          </Link>
        </div>
        <SuperAdminIconInput
          id="admin-password"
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
        <SuperAdminButton type="submit" fullWidth className="normal-case tracking-normal">
          Log In →
        </SuperAdminButton>

        <p className="text-center text-sm text-ll-text-muted">
          Seller access?{" "}
          <Link
            href="/seller/login"
            className="text-ll-label transition-opacity hover:opacity-80"
          >
            Go to seller portal
          </Link>
        </p>
      </div>
    </form>
  );
}
