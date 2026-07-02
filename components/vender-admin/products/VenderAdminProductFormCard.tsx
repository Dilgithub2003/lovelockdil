import type { ReactNode } from "react";

type VenderAdminProductFormCardProps = {
  title: string;
  icon: ReactNode;
  children: ReactNode;
};

export function VenderAdminProductFormCard({
  title,
  icon,
  children,
}: VenderAdminProductFormCardProps) {
  return (
    <section className="rounded-2xl bg-ll-card p-6 md:p-8">
      <div className="mb-6 flex items-center gap-3">
        <span className="text-ll-primary">{icon}</span>
        <h2 className="text-lg font-semibold text-white">{title}</h2>
      </div>
      {children}
    </section>
  );
}
