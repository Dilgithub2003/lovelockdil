"use client";

import { useState } from "react";
import { Select } from "@/components/ui/Select";
import { VenderAdminInput } from "@/components/vender-admin/ui/VenderAdminInput";
import { VENDER_ADMIN_USER_ROLE_LABELS } from "@/lib/constants/vender-admin-vendors";
import { VENDER_ADMIN_VAULT_STATUS_OPTIONS } from "@/lib/vender-admin-user-detail";
import type {
  VenderAdminUserDetail,
  VenderAdminUserRole,
  VenderAdminVaultStatus,
} from "@/lib/types/vender-admin-vendors";

type VenderAdminUserIdentityControlProps = {
  user: VenderAdminUserDetail;
};

function IdentityIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  );
}

export function VenderAdminUserIdentityControl({ user }: VenderAdminUserIdentityControlProps) {
  const [fullName, setFullName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [role, setRole] = useState<VenderAdminUserRole>(user.role);
  const [vaultStatus, setVaultStatus] = useState<VenderAdminVaultStatus>(user.vaultStatus);

  function handleSave() {
    // TODO: connect to super admin user update API
  }

  function handleInactivate() {
    setVaultStatus("inactive");
  }

  return (
    <article className="rounded-2xl border border-white/10 bg-ll-card p-6">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-ll-primary">
            <IdentityIcon />
          </span>
          <h2 className="text-lg font-semibold text-white">Identity &amp; Access Control</h2>
        </div>
        <span className="inline-flex rounded-full border border-ll-primary/40 px-3 py-1 text-[10px] font-semibold tracking-widest text-ll-primary uppercase">
          {vaultStatus === "active" ? "Active Status" : `${vaultStatus} Status`}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="user-full-name" className="text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
            Full Legal Name
          </label>
          <VenderAdminInput
            id="user-full-name"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="user-email" className="text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
            Email Address
          </label>
          <VenderAdminInput
            id="user-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="user-role" className="text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
            Access Role
          </label>
          <Select
            id="user-role"
            value={role}
            onChange={(event) => setRole(event.target.value as VenderAdminUserRole)}
          >
            {Object.entries(VENDER_ADMIN_USER_ROLE_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="user-vault-status" className="text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
            Vault Status
          </label>
          <Select
            id="user-vault-status"
            value={vaultStatus}
            onChange={(event) => setVaultStatus(event.target.value as VenderAdminVaultStatus)}
          >
            {VENDER_ADMIN_VAULT_STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          className="inline-flex items-center gap-2 text-sm font-medium text-ll-text-muted transition-colors hover:text-white"
        >
          <TrashIcon />
          Delete User
        </button>
        <div className="flex flex-wrap items-center gap-3 sm:justify-end">
          <button
            type="button"
            onClick={handleInactivate}
            className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            Inactivate
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="rounded-full bg-ll-primary px-6 py-2.5 text-sm font-semibold text-ll-bg transition-opacity hover:opacity-90"
          >
            Save Changes
          </button>
        </div>
      </div>
    </article>
  );
}
