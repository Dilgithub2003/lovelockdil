"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { MemberFilters } from "@/components/super-admin/users/MemberFilters";
import { VendorsTable } from "@/components/super-admin/vendors/VendorsTable";
import {
  SUPER_ADMIN_DEFAULT_REGISTRATION_WINDOW,
  SUPER_ADMIN_SANCTUARY_USERS_ALL,
  SUPER_ADMIN_USERS_PAGE_SIZE,
} from "@/lib/constants/super-admin-users";
import { SUPER_ADMIN_ROUTES } from "@/lib/constants/super-admin-routes";

function PlusIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
      <path d="M12 5v14M5 12h14" strokeLinecap="round" />
    </svg>
  );
}

function isWithinRegistrationWindow(isoDate: string) {
  const date = isoDate.slice(0, 10);
  return (
    date >= SUPER_ADMIN_DEFAULT_REGISTRATION_WINDOW.start &&
    date <= SUPER_ADMIN_DEFAULT_REGISTRATION_WINDOW.end
  );
}

export function VendorManagement() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filteredVendors = useMemo(() => {
    const query = search.trim().toLowerCase();

    return SUPER_ADMIN_SANCTUARY_USERS_ALL.filter((user) => {
      const isVendor = user.role === "vendor";
      const matchesSearch =
        !query ||
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query);
      const matchesWindow = isWithinRegistrationWindow(user.registeredAt);

      return isVendor && matchesSearch && matchesWindow;
    });
  }, [search]);

  const paginatedVendors = useMemo(() => {
    const start = (page - 1) * SUPER_ADMIN_USERS_PAGE_SIZE;
    return filteredVendors.slice(start, start + SUPER_ADMIN_USERS_PAGE_SIZE);
  }, [filteredVendors, page]);

  const totalCount = filteredVendors.length;

  function handleSearchChange(value: string) {
    setSearch(value);
    setPage(1);
  }

  function handleReset() {
    setSearch("");
    setPage(1);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-semibold text-white md:text-4xl">Vendor Management</h1>
          <p className="mt-3 text-sm leading-relaxed text-ll-text-muted md:text-base">
            Review vendor verification, storefront access, and product listings
            across the sanctuary marketplace.
          </p>
        </div>

        <Link
          href={SUPER_ADMIN_ROUTES.usersNew}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-ll-primary px-6 py-3 text-sm font-semibold text-ll-bg shadow-[0_0_24px_rgba(255,105,180,0.25)] transition-opacity hover:opacity-90"
        >
          <PlusIcon />
          Add New Vendor
        </Link>
      </div>

      <MemberFilters
        search={search}
        onSearchChange={handleSearchChange}
        onReset={handleReset}
        searchAriaLabel="Search vendors"
      />

      <VendorsTable
        vendors={paginatedVendors}
        totalCount={totalCount}
        page={page}
        pageSize={SUPER_ADMIN_USERS_PAGE_SIZE}
        onPageChange={setPage}
      />
    </div>
  );
}
