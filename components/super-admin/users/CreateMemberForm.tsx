"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { SuperAdminButton } from "@/components/super-admin/ui/SuperAdminButton";
import { SuperAdminFormField } from "@/components/super-admin/ui/SuperAdminFormField";
import { SuperAdminInput } from "@/components/super-admin/ui/SuperAdminInput";
import { SuperAdminPasswordInput } from "@/components/super-admin/ui/SuperAdminPasswordInput";
import {
  SUPER_ADMIN_ROLE_PRIVILEGES,
  SUPER_ADMIN_USER_ROLE_OPTIONS,
} from "@/lib/constants/super-admin-users";
import { SUPER_ADMIN_ROUTES } from "@/lib/constants/super-admin-routes";
import type {
  SuperAdminCreateMemberFormData,
  SuperAdminUserRole,
} from "@/lib/types/super-admin-users";

const initialFormData: SuperAdminCreateMemberFormData = {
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

export function CreateMemberForm() {
  const router = useRouter();
  const [formData, setFormData] = useState<SuperAdminCreateMemberFormData>(initialFormData);

  const privileges = SUPER_ADMIN_ROLE_PRIVILEGES[formData.role];

  function handleChange<K extends keyof SuperAdminCreateMemberFormData>(
    field: K,
    value: SuperAdminCreateMemberFormData[K],
  ) {
    setFormData((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: connect to vendor admin create member API
    router.push(SUPER_ADMIN_ROUTES.users);
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl bg-ll-card p-6 md:p-8">
      <div className="flex flex-col gap-6">
        <SuperAdminFormField label="Full Name" htmlFor="member-full-name">
          <SuperAdminInput
            id="member-full-name"
            name="fullName"
            placeholder="Enter member name"
            autoComplete="name"
            required
            value={formData.fullName}
            onChange={(event) => handleChange("fullName", event.target.value)}
          />
        </SuperAdminFormField>

        <SuperAdminFormField label="Email Address" htmlFor="member-email">
          <SuperAdminInput
            id="member-email"
            name="email"
            type="email"
            placeholder="email@sanctuary.com"
            autoComplete="email"
            required
            value={formData.email}
            onChange={(event) => handleChange("email", event.target.value)}
          />
        </SuperAdminFormField>

        <SuperAdminFormField label="Temporary Password" htmlFor="member-password">
          <SuperAdminPasswordInput
            id="member-password"
            name="password"
            placeholder="••••••••••"
            autoComplete="new-password"
            required
            value={formData.password}
            onChange={(event) => handleChange("password", event.target.value)}
          />
        </SuperAdminFormField>

        <div className="flex flex-col gap-3">
          <p className="text-xs font-medium tracking-wider text-ll-label uppercase">
            Account Role
          </p>
          <div className="inline-flex w-full max-w-md gap-1 rounded-xl bg-ll-card-elevated p-1">
            {SUPER_ADMIN_USER_ROLE_OPTIONS.map((option) => {
              const active = formData.role === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleChange("role", option.id as SuperAdminUserRole)}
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
          href={SUPER_ADMIN_ROUTES.users}
          className="text-sm font-medium text-ll-text-muted transition-colors hover:text-white"
        >
          Cancel
        </Link>
        <SuperAdminButton type="submit" className="gap-2 px-8 normal-case tracking-normal">
          <UserPlusIcon />
          Add Member
        </SuperAdminButton>
      </div>
    </form>
  );
}
