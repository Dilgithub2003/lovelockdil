"use client";

import Link from "next/link";
import {
  SUPER_ADMIN_ORDER_PRODUCT_TYPE_LABELS,
  SUPER_ADMIN_ORDER_STATE_LABELS,
} from "@/lib/constants/super-admin-orders";
import { superAdminOrderRoute } from "@/lib/constants/super-admin-routes";
import type { SuperAdminOrder } from "@/lib/types/super-admin-orders";

type SuperAdminOrdersTableProps = {
  orders: SuperAdminOrder[];
  totalCount: number;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
};

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${date}T12:00:00`));
}

function statusClassName(state: SuperAdminOrder["state"]) {
  if (state === "pending") {
    return "border-ll-primary/40 text-ll-primary";
  }

  return "border-white/20 text-white";
}

function ChevronLeftIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="m9 18 6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SuperAdminOrdersTable({
  orders,
  totalCount,
  page,
  pageSize,
  onPageChange,
}: SuperAdminOrdersTableProps) {
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const start = totalCount === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalCount);

  return (
    <section className="overflow-hidden rounded-2xl bg-ll-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left">
          <thead>
            <tr className="border-b border-white/10 text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
              <th className="px-6 py-4 font-medium">Customer</th>
              <th className="px-4 py-4 font-medium">Date</th>
              <th className="px-4 py-4 font-medium">Product Purchased</th>
              <th className="px-4 py-4 font-medium">Status</th>
              <th className="px-6 py-4 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {orders.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-sm text-ll-text-muted">
                  No orders match your filters.
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.id} className="transition-colors hover:bg-white/[0.02]">
                  <td className="px-6 py-4">
                    <Link
                      href={superAdminOrderRoute(order.id)}
                      className="flex items-center gap-3"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ll-card-elevated text-xs font-semibold text-ll-primary">
                        {order.customerInitials}
                      </div>
                      <div>
                        <p className="font-medium text-white">{order.customerName}</p>
                        <p className="text-xs text-ll-label">{order.customerEmail}</p>
                      </div>
                    </Link>
                  </td>
                  <td className="px-4 py-4">
                    <Link
                      href={superAdminOrderRoute(order.id)}
                      className="block text-sm text-ll-text-muted"
                    >
                      {formatDate(order.date)}
                    </Link>
                  </td>
                  <td className="px-4 py-4">
                    <Link href={superAdminOrderRoute(order.id)} className="block">
                      <p className="font-medium text-white">{order.productName}</p>
                      <p className="mt-0.5 text-[10px] tracking-widest text-ll-label uppercase">
                        {order.sku} · {SUPER_ADMIN_ORDER_PRODUCT_TYPE_LABELS[order.productType]}
                      </p>
                    </Link>
                  </td>
                  <td className="px-4 py-4">
                    <Link href={superAdminOrderRoute(order.id)} className="inline-flex">
                      <span
                        className={`inline-flex rounded-full border px-3 py-1 text-[10px] font-semibold tracking-widest uppercase ${statusClassName(order.state)}`}
                      >
                        {SUPER_ADMIN_ORDER_STATE_LABELS[order.state]}
                      </span>
                    </Link>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link
                      href={superAdminOrderRoute(order.id)}
                      className="text-sm font-semibold text-white"
                    >
                      {formatCurrency(order.amount)}
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-3 border-t border-white/10 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ll-primary">
          Showing {start} to {end} of {totalCount.toLocaleString()} transactions
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onPageChange(page - 1)}
            disabled={page <= 1}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-ll-nav-muted transition-colors hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Previous page"
          >
            <ChevronLeftIcon />
          </button>
          <button
            type="button"
            onClick={() => onPageChange(page + 1)}
            disabled={page >= totalPages}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-ll-nav-muted transition-colors hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Next page"
          >
            <ChevronRightIcon />
          </button>
        </div>
      </div>
    </section>
  );
}
