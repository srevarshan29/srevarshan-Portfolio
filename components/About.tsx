import type { AboutContent } from "@/lib/content/types";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

export function About({ about }: { about: AboutContent }) {
  const facts = [
    { label: "Education", values: about.education },
    { label: "Focus", values: about.focus },
    { label: "Career", values: about.career },
  ];

  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeader label={about.label} headline={about.headline} />
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-16">
          <Reveal className="space-y-5 text-[15px] leading-7 text-muted sm:text-base sm:leading-8">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>

          <Reveal delay={0.08}>
            <aside className="border border-line bg-surface p-6 sm:p-8">
              <dl className="space-y-8">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="mb-2 font-mono text-[10px] tracking-[0.24em] text-accent">
                      {fact.label.toUpperCase()}
                    </dt>
                    {fact.values.map((value) => (
                      <dd key={value} className="text-lg leading-snug text-foreground">
                        {value}
                      </dd>
                    ))}
                  </div>
                ))}
              </dl>
            </aside>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
