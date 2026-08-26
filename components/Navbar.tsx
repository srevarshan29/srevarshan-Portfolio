"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { navDesktop, navMobile } from "@/data/site";
import type { SiteSettings } from "@/lib/content/types";

export function Navbar({ site }: { site: SiteSettings }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    firstLinkRef.current?.focus();

    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
    menuButtonRef.current?.focus();
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || open
          ? "border-line bg-background/85 backdrop-blur-md"
          : "border-transparent bg-background/40 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-[4.25rem] w-full min-w-0 max-w-[1180px] items-center justify-between px-5 sm:px-8 lg:px-10">
        <a href="#home" className="group flex min-w-0 items-center gap-2 sm:gap-3">
          <span className="truncate text-[11px] font-semibold tracking-[0.14em] text-foreground sm:text-[13px] sm:tracking-[0.18em]">
            {site.shortName}
          </span>
          <span className="hidden min-w-0 items-center gap-2 border-l border-line pl-3 text-[11px] tracking-wide text-muted sm:flex">
            <span
              className="status-dot inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
              aria-hidden
            />
            <span className="truncate">{site.availability}</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {navDesktop.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] text-muted transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-line text-foreground lg:hidden"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open ? (
        <div
          id={panelId}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="border-t border-line bg-background/95 backdrop-blur-md lg:hidden"
        >
          <div className="flex items-center gap-2 px-5 pt-4 text-[11px] text-muted sm:hidden">
            <span
              className="status-dot inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
              aria-hidden
            />
            {site.availability}
          </div>
          <nav className="flex flex-col px-5 py-4" aria-label="Mobile">
            {navMobile.map((item, index) => (
              <a
                key={item.href}
                ref={index === 0 ? firstLinkRef : undefined}
                href={item.href}
                className="border-b border-line py-3.5 text-base text-foreground"
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
