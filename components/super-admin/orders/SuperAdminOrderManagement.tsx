"use client";

import { useMemo, useState } from "react";
import { SuperAdminOrderFilters } from "@/components/super-admin/orders/SuperAdminOrderFilters";
import { SuperAdminOrderSummaryCards } from "@/components/super-admin/orders/SuperAdminOrderSummaryCards";
import { SuperAdminOrdersTable } from "@/components/super-admin/orders/SuperAdminOrdersTable";
import {
  SUPER_ADMIN_ORDERS,
  SUPER_ADMIN_ORDERS_PAGE_SIZE,
} from "@/lib/constants/super-admin-orders";
import type {
  SuperAdminOrderDateRange,
  SuperAdminOrderProductTypeFilter,
  SuperAdminOrderStateFilter,
} from "@/lib/types/super-admin-orders";

function ToolsIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" strokeLinecap="round" />
    </svg>
  );
}

function isWithinDateRange(date: string, range: SuperAdminOrderDateRange) {
  if (range === "all_time") return true;

  const orderDate = new Date(`${date}T12:00:00`);
  const reference = new Date("2023-10-24T12:00:00");
  const days =
    range === "last_7_days" ? 7 : range === "last_30_days" ? 30 : 90;
  const cutoff = new Date(reference);
  cutoff.setDate(cutoff.getDate() - days);

  return orderDate >= cutoff && orderDate <= reference;
}

export function SuperAdminOrderManagement() {
  const [search, setSearch] = useState("");
  const [productType, setProductType] = useState<SuperAdminOrderProductTypeFilter>("all");
  const [dateRange, setDateRange] = useState<SuperAdminOrderDateRange>("last_30_days");
  const [state, setState] = useState<SuperAdminOrderStateFilter>("all");
  const [page, setPage] = useState(1);

  const filteredOrders = useMemo(() => {
    const query = search.trim().toLowerCase();

    return SUPER_ADMIN_ORDERS.filter((order) => {
      const matchesSearch =
        !query ||
        order.customerName.toLowerCase().includes(query) ||
        order.customerEmail.toLowerCase().includes(query) ||
        order.sku.toLowerCase().includes(query) ||
        order.id.toLowerCase().includes(query) ||
        order.productName.toLowerCase().includes(query) ||
        order.vendorName.toLowerCase().includes(query);

      const matchesProductType =
        productType === "all" || order.productType === productType;

      const matchesState = state === "all" || order.state === state;

      const matchesDate = isWithinDateRange(order.date, dateRange);

      return matchesSearch && matchesProductType && matchesState && matchesDate;
    });
  }, [search, productType, dateRange, state]);

  const paginatedOrders = useMemo(() => {
    const start = (page - 1) * SUPER_ADMIN_ORDERS_PAGE_SIZE;
    return filteredOrders.slice(start, start + SUPER_ADMIN_ORDERS_PAGE_SIZE);
  }, [filteredOrders, page]);

  function handleSearchChange(value: string) {
    setSearch(value);
    setPage(1);
  }

  function handleProductTypeChange(value: SuperAdminOrderProductTypeFilter) {
    setProductType(value);
    setPage(1);
  }

  function handleDateRangeChange(value: SuperAdminOrderDateRange) {
    setDateRange(value);
    setPage(1);
  }

  function handleStateChange(value: SuperAdminOrderStateFilter) {
    setState(value);
    setPage(1);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium tracking-widest text-ll-primary uppercase">
            Financial Records
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-white md:text-4xl">Orders</h1>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold tracking-wide text-white uppercase transition-opacity hover:opacity-90"
          >
            Export CSV
          </button>
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-ll-primary px-5 py-2.5 text-sm font-semibold tracking-wide text-ll-primary uppercase transition-opacity hover:opacity-90"
          >
            <ToolsIcon />
            Advanced Tools
          </button>
        </div>
      </div>

      <SuperAdminOrderFilters
        search={search}
        productType={productType}
        dateRange={dateRange}
        state={state}
        onSearchChange={handleSearchChange}
        onProductTypeChange={handleProductTypeChange}
        onDateRangeChange={handleDateRangeChange}
        onStateChange={handleStateChange}
      />

      <SuperAdminOrdersTable
        orders={paginatedOrders}
        totalCount={filteredOrders.length}
        page={page}
        pageSize={SUPER_ADMIN_ORDERS_PAGE_SIZE}
        onPageChange={setPage}
      />

      <SuperAdminOrderSummaryCards />
    </div>
  );
}
