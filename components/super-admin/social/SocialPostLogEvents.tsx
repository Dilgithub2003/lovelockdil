import type { SuperAdminPostLogEvent } from "@/lib/types/super-admin-posts";

type SocialPostLogEventsProps = {
  events: SuperAdminPostLogEvent[];
};

export function SocialPostLogEvents({ events }: SocialPostLogEventsProps) {
  return (
    <section className="rounded-2xl bg-ll-card p-6">
      <p className="text-[10px] font-medium tracking-widest text-ll-label uppercase">
        Recent Log Events
      </p>

      <div className="mt-6 space-y-6">
        {events.map((event, index) => {
          const isActive = event.status === "current";
          const isCompleted = event.status === "completed";

          return (
            <div key={event.id} className="relative flex gap-4">
              {index < events.length - 1 ? (
                <div
                  className="absolute top-5 left-[7px] h-[calc(100%+8px)] w-px bg-white/10"
                  aria-hidden
                />
              ) : null}

              <div
                className={`relative z-10 mt-1 h-3.5 w-3.5 shrink-0 rounded-full border-2 ${
                  isActive || isCompleted
                    ? "border-ll-primary bg-ll-primary"
                    : "border-white/20 bg-ll-card-elevated"
                }`}
              />

              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-white">{event.title}</p>
                <p className="mt-1 text-sm text-ll-text-muted">{event.description}</p>
                <p className="mt-1 text-xs text-ll-nav-muted">{event.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
