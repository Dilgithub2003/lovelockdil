import type { ReactNode } from "react";
import type { InputHTMLAttributes } from "react";
import { SuperAdminInput } from "@/components/super-admin/ui/SuperAdminInput";

type SuperAdminIconInputProps = InputHTMLAttributes<HTMLInputElement> & {
  icon: ReactNode;
};

export function SuperAdminIconInput({
  icon,
  className = "",
  ...props
}: SuperAdminIconInputProps) {
  return (
    <div className="relative">
      <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-zinc-400">
        {icon}
      </span>
      <SuperAdminInput className={`pl-11 ${className}`} {...props} />
    </div>
  );
}

function MailIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

export { MailIcon, LockIcon };
