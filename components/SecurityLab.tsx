import type { SecurityLabContent } from "@/lib/content/types";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

export function SecurityLab({ content }: { content: SecurityLabContent }) {
  return (
    <section id="lab" className="scroll-mt-24 border-t border-line bg-surface-2 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeader label="SECURITY LAB" headline="Hands-on security learning." />
          <p className="mb-12 max-w-2xl text-[15px] leading-7 text-muted">
            {content.intro}
          </p>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {content.areas.map((area, index) => (
            <Reveal key={area.id} delay={index * 0.04}>
              <article className="group h-full border border-line bg-background p-5 transition-colors hover:border-line-accent sm:p-6">
                <p className="font-mono text-[11px] tracking-[0.2em] text-accent">
                  {String(area.sortOrder).padStart(2, "0")}
                </p>
                <h3 className="mt-4 text-xl font-semibold tracking-tight">
                  {area.title}
                </h3>
                <p className="mt-2 font-mono text-[10px] tracking-[0.18em] text-muted-dim">
                  LEARNING AREA
                </p>
                {area.topics.length > 0 ? (
                  <ul className="mt-5 space-y-2">
                    {area.topics.map((topic) => (
                      <li key={topic} className="font-mono text-[12px] text-muted">
                        {topic}
                      </li>
                    ))}
                  </ul>
                ) : null}
                <p
                  className="mt-6 font-mono text-[10px] tracking-[0.2em] text-muted-dim transition-colors group-hover:text-accent"
                  aria-hidden
                >
                  EXPLORE →
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
