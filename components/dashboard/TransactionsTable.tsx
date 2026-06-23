import type { VaultTransaction } from "@/lib/types/transactions";

type TransactionsTableProps = {
  transactions: VaultTransaction[];
  totalCount: number;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
};

function formatCurrency(amount: number) {
  const formatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(Math.abs(amount));

  return amount >= 0 ? `+${formatted}` : `-${formatted}`;
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${date}T12:00:00`));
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

export function TransactionsTable({
  transactions,
  totalCount,
  page,
  pageSize,
  onPageChange,
}: TransactionsTableProps) {
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const start = totalCount === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalCount);

  return (
    <section className="overflow-hidden rounded-2xl bg-ll-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left">
          <thead>
            <tr className="border-b border-white/10 text-[10px] font-medium tracking-widest text-ll-nav-muted uppercase">
              <th className="px-6 py-4 font-medium">Recipient / Sender</th>
              <th className="px-4 py-4 font-medium">Date</th>
              <th className="px-4 py-4 font-medium">Category</th>
              <th className="px-4 py-4 font-medium">Vault Account</th>
              <th className="px-6 py-4 text-right font-medium">Amount</th>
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
              transactions.map((transaction) => (
                <tr
                  key={transaction.id}
                  className="transition-colors hover:bg-white/[0.02]"
                >
                  <td className="px-6 py-4">
                    <p className="font-medium text-white">{transaction.title}</p>
                    <p className="mt-0.5 text-xs text-ll-label">{transaction.subtitle}</p>
                  </td>
                  <td className="px-4 py-4 text-sm text-ll-text-muted">
                    <span className="block">{formatDate(transaction.date)}</span>
                    <span className="text-xs">{transaction.time}</span>
                  </td>
                  <td className="px-4 py-4">
                    <span className="inline-flex rounded-full border border-white/20 px-3 py-1 text-[10px] font-semibold tracking-widest text-white uppercase">
                      {transaction.categoryLabel}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <span className="inline-flex items-center gap-2 text-sm text-white">
                      <span className="h-2 w-2 rounded-full bg-ll-primary" />
                      {transaction.vaultAccount}
                    </span>
                  </td>
                  <td
                    className={`px-6 py-4 text-right text-sm font-semibold ${
                      transaction.amount >= 0 ? "text-ll-primary" : "text-white"
                    }`}
                  >
                    {formatCurrency(transaction.amount)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-3 border-t border-white/10 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ll-text-muted">
          Showing {start} to {end} of {totalCount} transactions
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
