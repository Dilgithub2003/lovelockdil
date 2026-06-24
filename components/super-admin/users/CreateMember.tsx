import Link from "next/link";
import { CreateMemberForm } from "@/components/super-admin/users/CreateMemberForm";
import { SUPER_ADMIN_ROUTES } from "@/lib/constants/super-admin-routes";

function BackIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CreateMember() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      <div className="flex flex-col gap-4">
        <Link
          href={SUPER_ADMIN_ROUTES.users}
          className="inline-flex w-fit items-center gap-2 text-sm font-medium text-ll-text-muted transition-colors hover:text-white"
        >
          <BackIcon />
          Create Member
        </Link>
        <h1 className="text-3xl font-semibold text-white md:text-4xl">Create New Member</h1>
      </div>

      <CreateMemberForm />
    </div>
  );
}
