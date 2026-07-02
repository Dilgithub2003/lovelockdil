import type { InputHTMLAttributes } from "react";

type VenderAdminInputProps = InputHTMLAttributes<HTMLInputElement>;

export function VenderAdminInput({ className = "", ...props }: VenderAdminInputProps) {
  return (
    <input
      className={`w-full rounded-xl bg-ll-input px-4 py-3.5 text-sm text-white placeholder:text-zinc-500 outline-none transition-colors focus:ring-2 focus:ring-ll-primary/40 ${className}`}
      {...props}
    />
  );
}
