import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Settings",
};

export default function SuperAdminSettingsPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-white">Settings</h1>
      <p className="mt-2 text-ll-text-muted">Configure admin sanctuary preferences.</p>
    </div>
  );
}
