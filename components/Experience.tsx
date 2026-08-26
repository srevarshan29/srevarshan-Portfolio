import type { ExperienceItem } from "@/lib/content/types";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

export function Experience({ items }: { items: ExperienceItem[] }) {
  return (
    <section id="experience" className="scroll-mt-24 border-t border-line py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeader label="EXPERIENCE" headline="Learning by building." />
        </Reveal>

        <ol className="relative ml-2 space-y-0 border-l border-line sm:ml-3">
          {items.map((item, index) => (
            <li key={item.id} className="relative pl-8 sm:pl-12">
              <span
                className="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full bg-accent"
                aria-hidden
              />
              <Reveal delay={index * 0.06} className="pb-12 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-mono text-[11px] tracking-[0.2em] text-muted-dim">
                    EXPERIENCE {String(item.sortOrder).padStart(2, "0")}
                  </p>
                  <p className="text-sm text-muted">{item.date}</p>
                </div>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                  {item.role}
                </h3>
                <p className="mt-1 text-accent">{item.organization}</p>
                {item.project ? (
                  <p className="mt-1 text-sm text-muted">{item.project}</p>
                ) : null}
                <p className="mt-4 max-w-2xl text-[15px] leading-7 text-muted">
                  {item.description}
                </p>
                {item.skills.length > 0 ? (
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {item.skills.map((skill) => (
                      <li
                        key={skill}
                        className="border border-line px-2.5 py-1 font-mono text-[11px] tracking-wide text-muted"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
