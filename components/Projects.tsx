"use client";

import { useId, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/content/types";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { DeepShieldVisual } from "@/components/projects/DeepShieldVisual";
import { GymVisual } from "@/components/projects/GymVisual";

function ProjectVisual({ visual }: { visual: Project["visual"] }) {
  if (visual === "deepshield") return <DeepShieldVisual />;
  if (visual === "gym") return <GymVisual />;
  return (
    <div className="flex h-full min-h-[260px] items-center justify-center bg-surface-2 sm:min-h-[340px] lg:min-h-[520px]">
      <p className="font-mono text-xs tracking-[0.2em] text-muted">PROJECT VISUAL</p>
    </div>
  );
}

function ProjectCard({ project, reverse }: { project: Project; reverse: boolean }) {
  const [open, setOpen] = useState(false);
  const detailsId = useId();
  const externalUrl = project.projectUrl || project.githubUrl;

  return (
    <article className="group relative min-w-0 overflow-hidden border border-line bg-surface">
      <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-300 [@media(hover:hover)]:group-hover:scale-x-100" />

      <div
        className={`grid min-w-0 lg:grid-cols-2 ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}
      >
        <div
          className={`relative min-h-[260px] overflow-hidden border-b border-line sm:min-h-[340px] lg:min-h-[520px] lg:border-b-0 ${
            reverse ? "lg:border-l" : "lg:border-r"
          }`}
        >
          <div className="h-full w-full transition-transform duration-700 ease-out [@media(hover:hover)]:group-hover:scale-[1.03]">
            <ProjectVisual visual={project.visual} />
          </div>
        </div>

        <div className="flex min-w-0 flex-col justify-center p-5 sm:p-10 lg:p-12">
          <p className="font-mono text-[11px] tracking-[0.24em] text-accent">
            {String(project.sortOrder).padStart(2, "0")}
          </p>
          <h3 className="mt-4 text-[clamp(1.75rem,5vw,2.25rem)] font-semibold tracking-tight transition-transform duration-300 [@media(hover:hover)]:group-hover:translate-x-0.5">
            {project.title}
          </h3>
          <p className="mt-2 text-sm text-muted">{project.subtitle}</p>
          <p className="mt-5 max-w-md text-[15px] leading-7 text-muted">
            {project.description}
          </p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="max-w-full truncate border border-line px-2.5 py-1 font-mono text-[11px] tracking-wide text-muted"
              >
                {tech}
              </li>
            ))}
          </ul>

          {externalUrl ? (
            <a
              href={externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-11 w-fit items-center gap-2 border-b border-accent pb-1 text-sm text-foreground"
            >
              {project.ctaLabel}
              <ArrowUpRight size={15} aria-hidden />
            </a>
          ) : (
            <button
              type="button"
              className="mt-8 inline-flex min-h-11 w-fit items-center gap-2 border-b border-accent pb-1 text-sm text-foreground"
              aria-expanded={open}
              aria-controls={detailsId}
              onClick={() => setOpen((value) => !value)}
            >
              {project.ctaLabel}
              <ArrowUpRight
                size={15}
                className={`shrink-0 transition-transform duration-300 ${open ? "rotate-90" : "[@media(hover:hover)]:group-hover:translate-x-0.5 [@media(hover:hover)]:group-hover:-translate-y-0.5"}`}
                aria-hidden
              />
            </button>
          )}

          {open && !externalUrl ? (
            <ul
              id={detailsId}
              className="mt-6 space-y-2 border-t border-line pt-5 text-sm text-muted"
            >
              {project.highlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent"
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function Projects({ items }: { items: Project[] }) {
  const featured = items.filter((item) => item.featured);

  return (
    <section id="projects" className="scroll-mt-24 border-t border-line py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeader
            label="SELECTED WORK"
            headline="Projects that turn ideas into working systems."
          />
        </Reveal>

        <div className="space-y-8 lg:space-y-12">
          {featured.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.05}>
              <ProjectCard project={project} reverse={index % 2 === 1} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
