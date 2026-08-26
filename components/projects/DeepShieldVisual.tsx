export function DeepShieldVisual() {
  return (
    <div className="relative h-full min-h-[280px] w-full bg-surface-2 sm:min-h-[340px] lg:min-h-[520px]">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-1/3 left-1/3 h-48 w-48 glow-spot" />

      <div className="absolute inset-6 grid grid-rows-[auto_1fr_auto] gap-4 sm:inset-8">
        <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-muted">
          <span>MEDIA ANALYSIS</span>
          <span className="text-accent">AI DETECTION</span>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {["FRAME A", "FRAME B", "FRAME C"].map((label, i) => (
            <div
              key={label}
              className="relative overflow-hidden border border-line bg-background/70"
            >
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage: `repeating-linear-gradient(${90 + i * 18}deg, rgba(182,255,0,0.12) 0 1px, transparent 1px 10px)`,
                }}
              />
              <div className="absolute inset-x-0 bottom-0 bg-background/80 p-2 font-mono text-[9px] tracking-widest text-muted">
                {label}
              </div>
            </div>
          ))}
        </div>

        <div className="border border-line bg-background/60 p-4">
          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-muted">
            <span>CONFIDENCE SIGNAL</span>
            <span>SECURE PROCESSING</span>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-full bg-linear-to-r from-transparent via-accent to-transparent opacity-70" />
          </div>
          <p className="mt-2 font-mono text-[10px] text-muted-dim">
            Decorative scan — not a measured result.
          </p>
        </div>
      </div>
    </div>
  );
}
