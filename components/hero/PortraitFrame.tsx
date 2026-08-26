import type { ReactNode } from "react";

/**
 * Editorial portrait frame for the hero.
 * Update site.portraitSrc in data/site.ts to swap the image.
 */
export function PortraitFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative w-full min-w-0">
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full glow-spot opacity-80"
        aria-hidden
      />

      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.25rem] border border-line bg-surface shadow-[0_24px_80px_rgba(0,0,0,0.45)] sm:aspect-[5/6] sm:rounded-[1.5rem] lg:aspect-[4/5]">
        <div className="absolute inset-0 bg-white">{children}</div>

        <div className="pointer-events-none absolute inset-0 border border-white/10" />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/70 via-background/10 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-background/20 via-transparent to-transparent" />

        <p className="absolute top-4 left-4 z-10 font-mono text-[10px] tracking-[0.22em] text-accent">
          PROFILE
        </p>
      </div>
    </div>
  );
}
