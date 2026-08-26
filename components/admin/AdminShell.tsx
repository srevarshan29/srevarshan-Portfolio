import Link from "next/link";
import { logoutAction } from "@/lib/actions/admin";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/hero", label: "Hero" },
  { href: "/admin/about", label: "About" },
  { href: "/admin/experience", label: "Experience" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/skills", label: "Skills" },
  { href: "/admin/certifications", label: "Certifications" },
  { href: "/admin/security", label: "Security Learning" },
  { href: "/admin/focus", label: "Current Focus" },
  { href: "/admin/settings", label: "Site Settings" },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col lg:flex-row">
        <aside className="border-b border-line bg-surface lg:w-64 lg:border-r lg:border-b-0">
          <div className="border-b border-line px-5 py-5">
            <p className="text-sm font-semibold">Portfolio Editor</p>
            <p className="mt-1 text-xs text-muted">Update your website content</p>
          </div>
          <nav className="flex flex-wrap gap-1 p-3 lg:flex-col" aria-label="Admin">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-2 text-sm text-muted transition-colors hover:bg-background hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="border-t border-line p-3">
            <Link
              href="/"
              target="_blank"
              className="mb-2 block rounded-md px-3 py-2 text-sm text-accent hover:underline"
            >
              View public site
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="w-full rounded-md border border-line px-3 py-2 text-left text-sm text-muted hover:text-foreground"
              >
                Log out
              </button>
            </form>
          </div>
        </aside>
        <main className="min-w-0 flex-1 p-5 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
