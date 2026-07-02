"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { VenderAdminButton } from "@/components/vender-admin/ui/VenderAdminButton";
import { VenderAdminFormField } from "@/components/vender-admin/ui/VenderAdminFormField";
import { VenderAdminInput } from "@/components/vender-admin/ui/VenderAdminInput";
import { VenderAdminPasswordInput } from "@/components/vender-admin/ui/VenderAdminPasswordInput";
import {
  VENDER_ADMIN_ROLE_PRIVILEGES,
  VENDER_ADMIN_USER_ROLE_OPTIONS,
} from "@/lib/constants/vender-admin-vendors";
import { VENDER_ADMIN_ROUTES } from "@/lib/constants/vender-admin-routes";
import type {
  VenderAdminCreateMemberFormData,
  VenderAdminUserRole,
} from "@/lib/types/vender-admin-vendors";

const initialFormData: VenderAdminCreateMemberFormData = {
  fullName: "",
  email: "",
  password: "",
  role: "general_user",
};

function InfoIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4M12 8h.01" strokeLinecap="round" />
    </svg>
  );
}

function UserPlusIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <line x1="19" x2="19" y1="8" y2="14" />
      <line x1="22" x2="16" y1="11" y2="11" />
    </svg>
  );
}

type VenderAdminCreateMemberFormProps = {
  defaultRole?: VenderAdminUserRole;
  redirectTo?: string;
  cancelHref?: string;
  submitLabel?: string;
};

export function VenderAdminCreateMemberForm({
  defaultRole = "vendor",
  redirectTo = VENDER_ADMIN_ROUTES.vendors,
  cancelHref = VENDER_ADMIN_ROUTES.vendors,
  submitLabel = "Add Vendor",
}: VenderAdminCreateMemberFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState<VenderAdminCreateMemberFormData>({
    ...initialFormData,
    role: defaultRole,
  });

  const privileges = VENDER_ADMIN_ROLE_PRIVILEGES[formData.role];

  function handleChange<K extends keyof VenderAdminCreateMemberFormData>(
    field: K,
    value: VenderAdminCreateMemberFormData[K],
  ) {
    setFormData((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: connect to vendor admin create member API
    router.push(redirectTo);
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl bg-ll-card p-6 md:p-8">
      <div className="flex flex-col gap-6">
        <VenderAdminFormField label="Full Name" htmlFor="member-full-name">
          <VenderAdminInput
            id="member-full-name"
            name="fullName"
            placeholder="Enter member name"
            autoComplete="name"
            required
            value={formData.fullName}
            onChange={(event) => handleChange("fullName", event.target.value)}
          />
        </VenderAdminFormField>

        <VenderAdminFormField label="Email Address" htmlFor="member-email">
          <VenderAdminInput
            id="member-email"
            name="email"
            type="email"
            placeholder="email@sanctuary.com"
            autoComplete="email"
            required
            value={formData.email}
            onChange={(event) => handleChange("email", event.target.value)}
          />
        </VenderAdminFormField>

        <VenderAdminFormField label="Temporary Password" htmlFor="member-password">
          <VenderAdminPasswordInput
            id="member-password"
            name="password"
            placeholder="••••••••••"
            autoComplete="new-password"
            required
            value={formData.password}
            onChange={(event) => handleChange("password", event.target.value)}
          />
        </VenderAdminFormField>

        <div className="flex flex-col gap-3">
          <p className="text-xs font-medium tracking-wider text-ll-label uppercase">
            Account Role
          </p>
          <div className="inline-flex w-full max-w-md gap-1 rounded-xl bg-ll-card-elevated p-1">
            {VENDER_ADMIN_USER_ROLE_OPTIONS.map((option) => {
              const active = formData.role === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleChange("role", option.id as VenderAdminUserRole)}
                  className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-ll-primary text-ll-bg"
                      : "text-ll-text-muted hover:text-white"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex gap-4 rounded-2xl bg-ll-card-elevated p-5">
          <span className="shrink-0 text-ll-primary">
            <InfoIcon />
          </span>
          <div>
            <p className="font-medium text-white">{privileges.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-ll-text-muted">
              {privileges.description}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-6">
        <Link
          href={cancelHref}
          className="text-sm font-medium text-ll-text-muted transition-colors hover:text-white"
        >
          Cancel
        </Link>
        <VenderAdminButton type="submit" className="gap-2 px-8 normal-case tracking-normal">
          <UserPlusIcon />
          {submitLabel}
        </VenderAdminButton>
      </div>
    </form>
  );
}
