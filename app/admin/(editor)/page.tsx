import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { getPortfolioContent } from "@/lib/content/get";

const shortcuts = [
  { href: "/admin/hero", label: "Edit Hero" },
  { href: "/admin/projects", label: "Edit Projects" },
  { href: "/admin/certifications", label: "Edit Certifications" },
  { href: "/admin/settings", label: "Site Settings" },
];

export default async function AdminDashboardPage() {
  const content = await getPortfolioContent();

  return (
    <div>
      <AdminPageHeader
        title="Dashboard"
        description="Welcome to your portfolio editor. Choose a section below to update your website."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <section className="rounded-lg border border-line bg-surface p-5">
          <h2 className="text-sm font-semibold">Availability</h2>
          <p className="mt-2 text-sm text-muted">{content.site.availability}</p>
        </section>
        <section className="rounded-lg border border-line bg-surface p-5">
          <h2 className="text-sm font-semibold">Last updated</h2>
          <p className="mt-2 text-sm text-muted">
            {content.updatedAt
              ? new Date(content.updatedAt).toLocaleString()
              : "Using local default content"}
          </p>
        </section>
      </div>

      <section className="mt-8">
        <h2 className="mb-3 text-sm font-semibold">Quick shortcuts</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {shortcuts.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md border border-line bg-background px-4 py-3 text-sm hover:border-line-accent"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
