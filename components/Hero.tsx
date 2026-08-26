"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { HeroContent, SiteSettings } from "@/lib/content/types";
import { Container } from "@/components/ui/Container";
import { NetworkVisual } from "@/components/hero/NetworkVisual";
import { PortraitFrame } from "@/components/hero/PortraitFrame";

export function Hero({
  hero,
  site,
}: {
  hero: HeroContent;
  site: SiteSettings;
}) {
  const reduce = useReducedMotion();

  const fade = (delay: number) =>
    reduce
      ? undefined
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20 lg:min-h-[100svh] lg:pt-32 lg:pb-8"
    >
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-50" />
      <div className="pointer-events-none absolute top-24 right-0 h-[20rem] w-[min(28rem,80vw)] translate-x-1/4 glow-spot sm:h-[28rem] sm:w-[28rem] sm:translate-x-0 sm:right-[-6%]" />

      <Container className="relative grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10 lg:min-h-[calc(100svh-8rem)]">
        <div className="max-w-xl">
          <motion.p
            className="mb-6 font-mono text-[11px] tracking-[0.28em] text-accent"
            {...fade(0.05)}
          >
            {hero.eyebrow}
          </motion.p>

          <motion.h1
            className="text-[clamp(2.25rem,9vw,5.2rem)] leading-[0.95] font-semibold tracking-[-0.04em] sm:leading-[0.92]"
            {...fade(0.12)}
          >
            <span className="block text-foreground">{hero.headlineLine1}</span>
            <span className="mt-1 block text-accent">{hero.headlineLine2}</span>
          </motion.h1>

          <motion.p
            className="mt-7 max-w-lg text-base leading-relaxed text-muted sm:text-lg"
            {...fade(0.2)}
          >
            {hero.description}
          </motion.p>

          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            {...fade(0.32)}
          >
            <a
              href={hero.primaryCtaHref}
              className="inline-flex h-12 w-full items-center justify-center rounded-md bg-accent px-6 text-sm font-semibold text-background transition-opacity hover:opacity-90 sm:w-auto"
            >
              {hero.primaryCtaLabel}
            </a>
            <a
              href={hero.secondaryCtaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md border border-line px-6 text-sm text-foreground transition-colors hover:border-line-accent sm:w-auto"
            >
              {hero.secondaryCtaLabel}
              <ArrowUpRight size={15} aria-hidden />
            </a>
          </motion.div>

          <motion.a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
            {...fade(0.38)}
          >
            {hero.linkedinLabel}
            <ArrowUpRight size={14} aria-hidden />
          </motion.a>
        </div>

        <motion.div className="relative" {...fade(0.18)}>
          {site.portraitSrc ? (
            <PortraitFrame>
              <Image
                src={site.portraitSrc}
                alt={site.portraitAlt}
                fill
                className="object-cover object-[center_18%]"
                sizes="(min-width: 1024px) 520px, 100vw"
                priority
              />
            </PortraitFrame>
          ) : (
            <NetworkVisual />
          )}
        </motion.div>
      </Container>
    </section>
  );
}
