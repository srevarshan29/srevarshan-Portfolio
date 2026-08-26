import { ArrowUpRight, Mail } from "lucide-react";
import type { ContactContent, SiteSettings } from "@/lib/content/types";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function Contact({
  site,
  contact,
}: {
  site: SiteSettings;
  contact: ContactContent;
}) {
  const actions = [
    {
      href: `mailto:${site.email}`,
      label: "Email Me",
      icon: Mail,
      primary: true,
      external: false,
    },
    {
      href: site.linkedin,
      label: "LinkedIn",
      icon: null,
      primary: false,
      external: true,
    },
    {
      href: site.github,
      label: "GitHub",
      icon: null,
      primary: false,
      external: true,
    },
  ];

  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <Reveal>
          <p className="mb-4 font-mono text-[11px] tracking-[0.28em] text-accent">
            {contact.label}
          </p>
          <h2 className="max-w-3xl text-3xl leading-[1.1] font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            {contact.headline}{" "}
            <span className="text-accent">{contact.headlineAccent}</span>
          </h2>
          <p className="mt-6 max-w-xl text-[15px] leading-7 text-muted">
            {contact.description}
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {actions.map((action) => (
              <a
                key={action.label}
                href={action.href}
                {...(action.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className={`inline-flex h-12 w-full items-center justify-center gap-2 rounded-md px-6 text-sm font-medium sm:w-auto ${
                  action.primary
                    ? "bg-accent text-background hover:opacity-90"
                    : "border border-line text-foreground hover:border-line-accent"
                }`}
              >
                {action.icon ? <action.icon size={16} aria-hidden /> : null}
                {action.label}
                {action.external ? (
                  <>
                    <ArrowUpRight size={14} aria-hidden />
                    <span className="sr-only"> (opens in new tab)</span>
                  </>
                ) : null}
              </a>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted-dim">{site.email}</p>
        </Reveal>
      </Container>
    </section>
  );
}
