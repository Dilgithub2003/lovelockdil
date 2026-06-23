import type { SelectHTMLAttributes } from "react";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement>;

export function Select({ className = "", disabled, children, ...props }: SelectProps) {
  return (
    <div className="relative">
      <select
        className={`w-full appearance-none rounded-xl bg-ll-input px-4 py-3.5 pr-10 text-sm text-white outline-none transition-colors focus:ring-2 focus:ring-ll-primary/40 ${disabled ? "cursor-default opacity-80" : ""} ${className}`}
        disabled={disabled}
        {...props}
      >
        {children}
      </select>
      <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-zinc-400">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </span>
    </div>
  );
}
