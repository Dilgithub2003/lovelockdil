"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import {
  AVAILABLE_BALANCE,
  DESTINATION_ACCOUNTS,
  WITHDRAW_PRESETS,
} from "@/lib/constants/withdraw";
import { SELLER_ROUTES } from "@/lib/constants/seller-routes";
import type { WithdrawPreset } from "@/lib/types/withdraw";

function BackIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function WalletIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
      <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
      <path d="M12 5v14M5 12h14" strokeLinecap="round" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SavingsIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V17h4v-2.3c1.3.3 2.7.5 4 .5s2.7-.2 4-.5V17h4v-2.5c2-1.5 2-2.7 2-4.5 0-5.3-7.5-6.5-11-5-.2-.6-1.5-2-3-2z" />
      <path d="M12 9v4M10 11h4" strokeLinecap="round" />
    </svg>
  );
}

function BankIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <line x1="3" x2="21" y1="22" y2="22" />
      <line x1="6" x2="6" y1="18" y2="11" />
      <line x1="10" x2="10" y1="18" y2="11" />
      <line x1="14" x2="14" y1="18" y2="11" />
      <line x1="18" x2="18" y1="18" y2="11" />
      <polygon points="12 2 20 7 4 7" />
    </svg>
  );
}

function CardIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect width="20" height="14" x="2" y="5" rx="2" />
      <line x1="2" x2="22" y1="10" y2="10" />
    </svg>
  );
}

function AccountIcon({ type }: { type: "savings" | "bank" | "card" }) {
  if (type === "bank") return <BankIcon />;
  if (type === "card") return <CardIcon />;
  return <SavingsIcon />;
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
}

function parseAmount(value: string) {
  const parsed = Number.parseFloat(value.replace(/[^0-9.]/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
}

export function WithdrawPage() {
  const [amount, setAmount] = useState("");
  const [activePreset, setActivePreset] = useState<WithdrawPreset>(null);
  const [selectedAccountId, setSelectedAccountId] = useState(
    DESTINATION_ACCOUNTS[0]?.id ?? "",
  );

  const numericAmount = parseAmount(amount);
  const canSubmit = numericAmount > 0 && numericAmount <= AVAILABLE_BALANCE && selectedAccountId;

  function applyPreset(preset: WithdrawPreset) {
    if (!preset) return;

    setActivePreset(preset);
    const value =
      preset === "all"
        ? AVAILABLE_BALANCE
        : AVAILABLE_BALANCE * (Number.parseInt(preset, 10) / 100);

    setAmount(value.toFixed(2));
  }

  function handleAmountChange(value: string) {
    setActivePreset(null);
    setAmount(value.replace(/[^0-9.]/g, ""));
  }

  function handleSubmit() {
    if (!canSubmit) return;
    console.log("Review withdrawal:", {
      amount: numericAmount,
      accountId: selectedAccountId,
    });
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-4">
        <Link
          href={SELLER_ROUTES.transactions}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ll-card text-ll-nav-muted transition-colors hover:text-white"
          aria-label="Back to The Vault"
        >
          <BackIcon />
        </Link>
        <h1 className="text-2xl font-semibold text-white md:text-3xl">Cash withdraw</h1>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col gap-4">
          <section className="rounded-2xl bg-ll-card p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium tracking-widest text-ll-label uppercase">
                  Available Balance
                </p>
                <p className="mt-3 text-4xl font-semibold text-white">
                  {formatCurrency(AVAILABLE_BALANCE)}
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-ll-input text-ll-primary">
                <WalletIcon />
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2 text-sm text-ll-text-muted">
              <div className="flex items-center">
                <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-ll-bg bg-ll-card-elevated text-[10px] font-semibold text-ll-primary">
                  ER
                </div>
                <div className="-ml-1.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-ll-bg bg-ll-primary/30 text-[10px] font-semibold text-white">
                  JV
                </div>
              </div>
              <span>Secured in Your Shared Vault</span>
            </div>
          </section>

          <section className="rounded-2xl bg-ll-card p-6">
            <p className="text-xs font-medium tracking-widest text-ll-label uppercase">
              Amount to Withdraw
            </p>

            <div className="mt-4 flex items-center rounded-xl bg-ll-input px-4 py-6">
              <span className="text-3xl font-semibold text-ll-nav-muted">$</span>
              <input
                type="text"
                inputMode="decimal"
                placeholder="0.00"
                value={amount}
                onChange={(e) => handleAmountChange(e.target.value)}
                className="ml-2 w-full bg-transparent text-3xl font-semibold text-white outline-none placeholder:text-zinc-600 md:text-4xl"
                aria-label="Withdrawal amount"
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {WITHDRAW_PRESETS.map((preset) => {
                const isActive = activePreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => applyPreset(preset.id)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-opacity hover:opacity-90 ${
                      isActive
                        ? "bg-ll-primary text-ll-bg"
                        : "bg-ll-input text-ll-nav-muted"
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </section>

          <section className="rounded-2xl border border-ll-primary/30 bg-ll-revenue p-6">
            <div className="flex gap-4">
              <span className="shrink-0 text-ll-primary">
                <ShieldIcon />
              </span>
              <div>
                <p className="font-semibold text-white">Vault-Lock™ Protection Active</p>
                <p className="mt-2 text-sm leading-relaxed text-ll-text-muted">
                  This withdrawal requires dual-authorization. A confirmation request
                  will be sent to your partner&apos;s device once you proceed.
                </p>
              </div>
            </div>
          </section>
        </div>

        <div className="flex flex-col gap-6">
          <section>
            <div className="mb-4 flex items-center justify-between gap-4">
              <p className="text-xs font-medium tracking-widest text-ll-label uppercase">
                Destination Account
              </p>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-ll-primary transition-opacity hover:opacity-80"
              >
                <PlusIcon />
                Add New
              </button>
            </div>

            <div className="flex flex-col gap-3">
              {DESTINATION_ACCOUNTS.map((account) => {
                const isSelected = selectedAccountId === account.id;
                return (
                  <button
                    key={account.id}
                    type="button"
                    onClick={() => setSelectedAccountId(account.id)}
                    className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-colors ${
                      isSelected
                        ? "border-ll-primary/50 bg-ll-card"
                        : "border-white/10 bg-ll-card hover:border-white/20"
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                        isSelected
                          ? "border-ll-primary bg-ll-primary"
                          : "border-ll-nav-muted bg-transparent"
                      }`}
                    >
                      {isSelected ? (
                        <span className="h-2 w-2 rounded-full bg-ll-bg" />
                      ) : null}
                    </span>

                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ll-input text-ll-primary">
                      <AccountIcon type={account.icon} />
                    </span>

                    <span className="min-w-0">
                      <p className="font-medium text-white">{account.name}</p>
                      <p className="mt-0.5 text-sm text-ll-text-muted">
                        {account.institution} •••• {account.lastFour}
                      </p>
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <div className="mt-auto flex flex-col gap-4">
            <Button
              type="button"
              fullWidth
              disabled={!canSubmit}
              onClick={handleSubmit}
              className="normal-case tracking-normal"
            >
              <span className="inline-flex items-center gap-2">
                Review Withdrawal
                <ArrowRightIcon />
              </span>
            </Button>
            <p className="text-center text-[10px] leading-relaxed tracking-widest text-ll-text-muted uppercase">
              Funds usually arrive within 1-2 business days. Standard ACH transfer
              rules apply.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
