import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input({ className = "", readOnly, ...props }: InputProps) {
  return (
    <input
      className={`w-full rounded-xl bg-ll-input px-4 py-3.5 text-sm text-white placeholder:text-zinc-500 outline-none transition-colors focus:ring-2 focus:ring-ll-primary/40 ${readOnly ? "cursor-default opacity-80" : ""} ${className}`}
      readOnly={readOnly}
      {...props}
    />
  );
}
