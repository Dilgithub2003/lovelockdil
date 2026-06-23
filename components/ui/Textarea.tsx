import type { TextareaHTMLAttributes } from "react";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

export function Textarea({ className = "", readOnly, ...props }: TextareaProps) {
  return (
    <textarea
      className={`w-full resize-none rounded-xl bg-ll-input px-4 py-3.5 text-sm text-white placeholder:text-zinc-500 outline-none transition-colors focus:ring-2 focus:ring-ll-primary/40 ${readOnly ? "cursor-default opacity-80" : ""} ${className}`}
      readOnly={readOnly}
      {...props}
    />
  );
}
