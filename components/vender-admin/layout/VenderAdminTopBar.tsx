import { VENDER_ADMIN_USER } from "@/lib/constants/vender-admin";

function BellIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

export function VenderAdminTopBar() {
  return (
    <header className="flex items-center justify-end gap-4 border-b border-white/10 px-6 py-4 md:gap-5 md:px-8">
      <button
        type="button"
        className="relative text-ll-nav-muted transition-colors hover:text-white"
        aria-label="Notifications"
      >
        <BellIcon />
        <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-ll-primary" />
      </button>

      <div className="ml-2 flex items-center gap-3 border-l border-white/10 pl-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-ll-card-elevated text-ll-nav-muted">
          <UserIcon />
        </div>
        <span className="text-xs font-semibold tracking-widest text-white uppercase">
          {VENDER_ADMIN_USER.topRole}
        </span>
      </div>
    </header>
  );
}
