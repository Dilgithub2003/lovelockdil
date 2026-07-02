import type { ReactNode } from "react";

type VenderAdminFormFieldProps = {
  label: string;
  htmlFor: string;
  children: ReactNode;
  className?: string;
};

export function VenderAdminFormField({
  label,
  htmlFor,
  children,
  className = "",
}: VenderAdminFormFieldProps) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label
        htmlFor={htmlFor}
        className="text-xs font-medium tracking-wider text-ll-label uppercase"
      >
        {label}
      </label>
      {children}
    </div>
  );
}
