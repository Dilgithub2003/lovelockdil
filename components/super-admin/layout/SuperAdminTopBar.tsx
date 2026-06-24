import { SUPER_ADMIN_USER } from "@/lib/constants/super-admin";

function BellIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" strokeLinecap="round" />
    </svg>
  );
}

function HelpIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" strokeLinecap="round" />
      <path d="M12 17h.01" />
    </svg>
  );
}

export function SuperAdminTopBar() {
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
      <button
        type="button"
        className="text-ll-nav-muted transition-colors hover:text-white"
        aria-label="Settings"
      >
        <SettingsIcon />
      </button>
      <button
        type="button"
        className="text-ll-nav-muted transition-colors hover:text-white"
        aria-label="Help"
      >
        <HelpIcon />
      </button>

      <div className="ml-2 flex items-center gap-3 border-l border-white/10 pl-4 md:ml-4">
        <div className="hidden text-right sm:block">
          <p className="text-sm font-medium text-white">{SUPER_ADMIN_USER.shortName}</p>
          <p className="text-[10px] tracking-widest text-ll-nav-muted uppercase">
            {SUPER_ADMIN_USER.topRole}
          </p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-ll-primary/40 bg-ll-card-elevated text-sm font-semibold text-ll-primary">
          {SUPER_ADMIN_USER.initials}
        </div>
      </div>
    </header>
  );
}
