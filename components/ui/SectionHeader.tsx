export function SectionHeader({
  label,
  headline,
  align = "left",
}: {
  label: string;
  headline: string;
  align?: "left" | "center";
}) {
  return (
    <header
      className={`mb-10 max-w-3xl sm:mb-14 ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      <p className="mb-4 font-mono text-[11px] tracking-[0.28em] text-accent">
        {label}
      </p>
      <h2 className="text-3xl leading-[1.12] font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
        {headline}
      </h2>
    </header>
  );
}
