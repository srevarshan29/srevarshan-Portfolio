import type { SiteSettings } from "@/lib/content/types";
import { Container } from "@/components/ui/Container";

export function Footer({ site }: { site: SiteSettings }) {
  return (
    <footer className="border-t border-line py-8">
      <Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-[12px] font-semibold tracking-[0.18em]">
            {site.shortName}
          </p>
          <p className="mt-1 text-sm text-muted">{site.title}</p>
        </div>
        <p className="text-sm text-muted-dim">© 2026 {site.name}</p>
        <nav
          className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted"
          aria-label="Footer"
        >
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground"
          >
            LinkedIn
            <span className="sr-only"> (opens in new tab)</span>
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground"
          >
            GitHub
            <span className="sr-only"> (opens in new tab)</span>
          </a>
          <a href={`mailto:${site.email}`} className="hover:text-foreground">
            Email
          </a>
        </nav>
      </Container>
    </footer>
  );
}
