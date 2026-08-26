import type { Certification } from "@/lib/content/types";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

export function Certifications({ items }: { items: Certification[] }) {
  const completed = items.filter((item) => item.status === "completed");
  const inProgress = items.filter((item) => item.status === "in-progress");

  return (
    <section id="certifications" className="scroll-mt-24 border-t border-line py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeader label="CERTIFICATIONS" headline="Continuous learning." />
        </Reveal>

        <div className="grid gap-4 md:grid-cols-3">
          {completed.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.05}>
              <article className="h-full border border-line bg-surface p-6">
                <p className="font-mono text-[11px] tracking-[0.2em] text-muted-dim">
                  CERTIFICATION {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-5 text-xl leading-snug font-semibold">
                  {item.title}
                </h3>
                {item.provider ? (
                  <p className="mt-3 text-sm text-muted">{item.provider}</p>
                ) : null}
                {item.program ? (
                  <p className="mt-1 text-sm text-muted-dim">{item.program}</p>
                ) : null}
                {item.date ? (
                  <p className="mt-6 font-mono text-[12px] text-accent">{item.date}</p>
                ) : null}
                {item.credentialUrl ? (
                  <a
                    href={item.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block text-sm text-accent hover:underline"
                  >
                    View credential
                  </a>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>

        {inProgress.length > 0 ? (
          <div className="mt-6 flex flex-wrap gap-3">
            {inProgress.map((item) => (
              <p
                key={item.id}
                className="border border-dashed border-line-accent px-4 py-2 font-mono text-[12px] tracking-[0.16em] text-muted"
              >
                {item.title}
                {item.program ? ` — ${item.program}` : " — In Progress"}
              </p>
            ))}
          </div>
        ) : null}
      </Container>
    </section>
  );
}
