const features = [
  "Multi-tenant architecture (each gym operates as an isolated workspace)",
  "Member management and scheduling",
  "Subscription and billing handling",
  "Trainer and workout/diet plan tracking",
];

export function GymVisual() {
  return (
    <div className="relative flex h-full min-h-[280px] w-full items-center bg-surface-2 sm:min-h-[340px] lg:min-h-[520px]">
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="relative w-full px-8 py-10 sm:px-12 sm:py-14">
        <p className="font-mono text-[10px] tracking-[0.2em] text-accent">
          GYM MANAGEMENT PLATFORM
        </p>
        <p className="mt-2 font-mono text-[10px] tracking-[0.16em] text-muted-dim">
          KEY FEATURES
        </p>

        <ul className="mt-8 space-y-4">
          {features.map((feature) => (
            <li key={feature} className="flex gap-3 text-sm leading-6 text-muted">
              <span
                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                aria-hidden
              />
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
