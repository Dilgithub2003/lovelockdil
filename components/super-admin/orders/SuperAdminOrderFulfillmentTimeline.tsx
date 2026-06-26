import type { SuperAdminFulfillmentStep } from "@/lib/types/super-admin-orders";

type SuperAdminOrderFulfillmentTimelineProps = {
  steps: SuperAdminFulfillmentStep[];
};

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden>
      <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function TruckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
      <path d="M15 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 13.52 8H14" />
      <circle cx="17" cy="18" r="2" />
      <circle cx="7" cy="18" r="2" />
    </svg>
  );
}

function HomeIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

function StepIcon({ step }: { step: SuperAdminFulfillmentStep }) {
  if (step.status === "completed") return <CheckIcon />;
  if (step.icon === "truck") return <TruckIcon />;
  if (step.icon === "home") return <HomeIcon />;
  return <CheckIcon />;
}

export function SuperAdminOrderFulfillmentTimeline({
  steps,
}: SuperAdminOrderFulfillmentTimelineProps) {
  return (
    <section className="rounded-2xl bg-ll-card p-6 md:p-8">
      <p className="text-[10px] font-medium tracking-widest text-ll-label uppercase">
        Fulfillment Timeline
      </p>

      <div className="mt-8 overflow-x-auto pb-2">
        <div className="flex min-w-[640px] items-start justify-between">
          {steps.map((step, index) => {
            const isCompleted = step.status === "completed";
            const isCurrent = step.status === "current";
            const isActive = isCompleted || isCurrent;

            return (
              <div key={step.id} className="relative flex flex-1 flex-col items-center">
                {index < steps.length - 1 ? (
                  <div
                    className={`absolute top-4 left-[calc(50%+16px)] h-0.5 w-[calc(100%-32px)] ${
                      isCompleted ? "bg-ll-primary" : "bg-ll-input"
                    }`}
                    aria-hidden
                  />
                ) : null}

                <div
                  className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 ${
                    isActive
                      ? "border-ll-primary bg-ll-primary text-ll-bg"
                      : "border-ll-input bg-ll-card-elevated text-ll-nav-muted"
                  }`}
                >
                  <StepIcon step={step} />
                </div>

                <p
                  className={`mt-3 text-[10px] font-semibold tracking-widest uppercase ${
                    isActive ? "text-white" : "text-ll-nav-muted"
                  }`}
                >
                  {step.label}
                </p>
                <p className="mt-1 text-center text-[10px] text-ll-text-muted">
                  {step.sublabel}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
