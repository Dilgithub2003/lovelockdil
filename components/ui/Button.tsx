import type { ButtonHTMLAttributes } from "react";

export const primaryButtonClassName =
  "inline-flex items-center justify-center rounded-full bg-ll-primary px-6 py-2.5 text-sm font-semibold text-ll-bg transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost";
  fullWidth?: boolean;
};

export function Button({
  variant = "primary",
  fullWidth = false,
  className = "",
  children,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-semibold tracking-widest uppercase transition-opacity disabled:cursor-not-allowed disabled:opacity-50";

  const variants = {
    primary: "bg-ll-primary text-ll-bg hover:opacity-90",
    ghost: "border border-white/20 text-white hover:bg-white/5",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? "w-full" : ""} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
