import type { ButtonHTMLAttributes } from "react";

export const VenderAdminPrimaryButtonClassName =
  "inline-flex items-center justify-center rounded-full bg-ll-primary px-6 py-2.5 text-sm font-semibold text-ll-bg transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50";

type VenderAdminButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  fullWidth?: boolean;
};

export function VenderAdminButton({
  fullWidth = false,
  className = "",
  children,
  ...props
}: VenderAdminButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center rounded-full bg-ll-primary px-6 py-3.5 text-sm font-semibold tracking-widest text-ll-bg uppercase transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 ${fullWidth ? "w-full" : ""} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
