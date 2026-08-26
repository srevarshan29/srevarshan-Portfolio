export function TechStack({ items }: { items: string[] }) {
  const stack = [...items, ...items];

  return (
    <section
      aria-label="Technology stack"
      className="border-y border-line bg-surface-2 py-5"
    >
      <p className="sr-only">{items.join(", ")}</p>
      <div className="overflow-hidden" aria-hidden>
        <div className="marquee-track flex items-center gap-10 pr-10">
          {stack.map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="flex shrink-0 items-center gap-10 font-mono text-[11px] tracking-[0.18em] text-muted sm:text-[12px] sm:tracking-[0.22em]"
            >
              {item}
              <span className="h-1 w-1 rounded-full bg-accent" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
