import type { SkillGroup } from "@/lib/content/types";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

export function Skills({ groups }: { groups: SkillGroup[] }) {
  return (
    <section id="skills" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeader label="TECHNICAL SKILLS" headline="Tools I work with." />
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {groups.map((group, index) => (
            <Reveal key={group.id} delay={index * 0.05}>
              <article className="h-full border border-line p-6 sm:p-7">
                <h3 className="font-mono text-[11px] tracking-[0.22em] text-accent">
                  {group.title.toUpperCase()}
                </h3>
                <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-foreground"
                    >
                      <span className="h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
