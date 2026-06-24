"use client";

import type { SuperAdminLedgerTransaction } from "@/lib/types/super-admin-transactions";

type TransactionLedgerTableProps = {
  transactions: SuperAdminLedgerTransaction[];
  totalCount: number;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
};

function formatValue(amount: number) {
  const formatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(Math.abs(amount));

  return amount >= 0 ? `+${formatted}` : `-${formatted}`;
}

function formatTimestamp(isoDate: string) {
  const date = new Date(isoDate);
  const datePart = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
  const timePart = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
    hour12: false,
  }).format(date);

  return { datePart, timePart: `${timePart} GMT` };
}

function getPageNumbers(current: number, total: number) {
  if (total <= 5) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  const pages = new Set<number>([1, total, current, current - 1, current + 1]);
  return [...pages]
    .filter((page) => page >= 1 && page <= total)
    .sort((a, b) => a - b);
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

export function TransactionLedgerTable({
  transactions,
  totalCount,
  page,
  pageSize,
  onPageChange,
}: TransactionLedgerTableProps) {
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const start = totalCount === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalCount);
  const pageNumbers = getPageNumbers(page, totalPages);

  return (
    <section className="overflow-hidden rounded-2xl bg-ll-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[960px] text-left">
          <thead>
            <tr className="border-b border-white/10 text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
              <th className="px-6 py-4 font-medium">Transaction ID</th>
              <th className="px-4 py-4 font-medium">User Entity</th>
              <th className="px-4 py-4 font-medium">Value</th>
              <th className="px-4 py-4 font-medium">Protocol</th>
              <th className="px-6 py-4 font-medium">Timestamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {transactions.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-sm text-ll-text-muted">
                  No transactions match your filters.
                </td>
              </tr>
            ) : (
              transactions.map((transaction) => {
                const { datePart, timePart } = formatTimestamp(transaction.timestamp);
                const isPositive = transaction.amount >= 0;

                return (
                  <tr key={transaction.id} className="transition-colors hover:bg-white/[0.02]">
                    <td className="px-6 py-4 text-sm font-medium text-white">
                      {transaction.transactionCode}
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ll-card-elevated text-xs font-semibold text-ll-primary">
                          {transaction.initials}
                        </div>
                        <div>
                          <p className="font-medium text-white">{transaction.userName}</p>
                          <p className="text-xs text-ll-text-muted">{transaction.userRoleLabel}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`text-sm font-semibold ${
                          isPositive ? "text-ll-primary" : "text-white"
                        }`}
                      >
                        {formatValue(transaction.amount)}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-[10px] font-semibold tracking-widest uppercase ${
                          transaction.protocol === "deposit"
                            ? "bg-ll-revenue text-ll-primary"
                            : "bg-ll-card-elevated text-white"
                        }`}
                      >
                        {transaction.protocol.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-white">{datePart}</p>
                      <p className="mt-0.5 text-xs text-ll-text-muted">{timePart}</p>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-3 border-t border-white/10 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ll-text-muted">
          Showing {start} - {end} of {totalCount.toLocaleString()} transactions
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

          {pageNumbers.map((pageNumber, index) => {
            const previous = pageNumbers[index - 1];
            const showEllipsis = previous !== undefined && pageNumber - previous > 1;

            return (
              <span key={pageNumber} className="flex items-center gap-2">
                {showEllipsis ? (
                  <span className="px-1 text-xs text-ll-nav-muted">…</span>
                ) : null}
                <button
                  type="button"
                  onClick={() => onPageChange(pageNumber)}
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-medium transition-colors ${
                    page === pageNumber
                      ? "bg-ll-primary text-ll-bg"
                      : "border border-white/10 text-ll-nav-muted hover:text-white"
                  }`}
                  aria-label={`Page ${pageNumber}`}
                  aria-current={page === pageNumber ? "page" : undefined}
                >
                  {pageNumber}
                </button>
              </span>
            );
          })}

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
