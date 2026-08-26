import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function CurrentFocus({ items }: { items: string[] }) {
  return (
    <section className="border-y border-line bg-surface py-14 sm:py-16">
      <Container>
        <Reveal>
          <p className="mb-6 font-mono text-[11px] tracking-[0.28em] text-accent">
            CURRENTLY FOCUSED ON
          </p>
          <ul className="flex flex-wrap gap-2.5">
            {items.map((item) => (
              <li
                key={item}
                className="border border-line px-3.5 py-2 text-sm text-foreground"
              >
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
