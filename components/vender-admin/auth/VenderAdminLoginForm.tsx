"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { VenderAdminButton } from "@/components/vender-admin/ui/VenderAdminButton";
import { VenderAdminFormField } from "@/components/vender-admin/ui/VenderAdminFormField";
import {
  LockIcon,
  MailIcon,
  VenderAdminIconInput,
} from "@/components/vender-admin/ui/VenderAdminIconInput";
import { VENDER_ADMIN_ROUTES } from "@/lib/constants/vender-admin-routes";
import type { VenderAdminLoginFormData } from "@/lib/types/vender-admin";

const initialFormData: VenderAdminLoginFormData = {
  email: "",
  password: "",
};

export function VenderAdminLoginForm() {
  const router = useRouter();
  const [formData, setFormData] = useState<VenderAdminLoginFormData>(initialFormData);

  function handleChange(field: keyof VenderAdminLoginFormData, value: string) {
    setFormData((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: connect to vendor admin login API
    router.push(VENDER_ADMIN_ROUTES.home);
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-6">
      <VenderAdminFormField label="Email Address" htmlFor="vender-admin-email">
        <VenderAdminIconInput
          id="vender-admin-email"
          name="email"
          type="email"
          icon={<MailIcon />}
          placeholder="vendor@lovelock.com"
          autoComplete="email"
          required
          value={formData.email}
          onChange={(event) => handleChange("email", event.target.value)}
        />
      </VenderAdminFormField>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-4">
          <label
            htmlFor="vender-admin-password"
            className="text-xs font-medium tracking-wider text-ll-label uppercase"
          >
            Password
          </label>
          <Link
            href={`${VENDER_ADMIN_ROUTES.login}?forgot=1`}
            className="text-xs font-medium tracking-wider text-ll-text-muted uppercase transition-opacity hover:opacity-80"
          >
            Forgot password?
          </Link>
        </div>
        <VenderAdminIconInput
          id="vender-admin-password"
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
        <VenderAdminButton type="submit" fullWidth className="normal-case tracking-normal">
          Log In →
        </VenderAdminButton>

        <p className="text-center text-sm text-ll-text-muted">
          Super admin access?{" "}
          <Link
            href="/super-admin/login"
            className="text-ll-label transition-opacity hover:opacity-80"
          >
            Go to super admin
          </Link>
        </p>
      </div>
    </form>
  );
}
