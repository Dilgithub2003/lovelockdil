import type { ReactNode } from "react";

type FormFieldProps = {
  label: string;
  htmlFor: string;
  children: ReactNode;
  className?: string;
};

export function FormField({
  label,
  htmlFor,
  children,
  className = "",
}: FormFieldProps) {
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
