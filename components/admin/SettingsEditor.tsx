"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { FormField, inputClassName, textareaClassName } from "@/components/admin/FormField";
import { SaveBar } from "@/components/admin/SaveBar";
import { saveContactAction, saveSiteSettingsAction } from "@/lib/actions/admin";
import type { ContactContent, SiteSettings } from "@/lib/content/types";

export function SettingsEditor({
  site,
  contact,
}: {
  site: SiteSettings;
  contact: ContactContent;
}) {
  const router = useRouter();
  const [siteForm, setSiteForm] = useState(site);
  const [contactForm, setContactForm] = useState(contact);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setMessage(null);
    setError(null);

    const siteResult = await saveSiteSettingsAction(siteForm);
    if (!siteResult.ok) {
      setSaving(false);
      setError(siteResult.error);
      return;
    }

    const contactResult = await saveContactAction(contactForm);
    setSaving(false);
    if (!contactResult.ok) {
      setError(contactResult.error);
      return;
    }

    setMessage("Site settings saved.");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit}>
      <AdminPageHeader
        title="Site Settings"
        description="Update your name, contact links, availability, and contact section text."
      />

      <div className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-sm font-semibold">Profile</h2>
          <FormField label="Full name">
            <input className={inputClassName} value={siteForm.name} onChange={(e) => setSiteForm({ ...siteForm, name: e.target.value })} />
          </FormField>
          <FormField label="Navbar name">
            <input className={inputClassName} value={siteForm.shortName} onChange={(e) => setSiteForm({ ...siteForm, shortName: e.target.value })} />
          </FormField>
          <FormField label="Professional label" hint="Avoid sounding like a current job title">
            <input className={inputClassName} value={siteForm.title} onChange={(e) => setSiteForm({ ...siteForm, title: e.target.value })} />
          </FormField>
          <FormField label="Availability status">
            <input className={inputClassName} value={siteForm.availability} onChange={(e) => setSiteForm({ ...siteForm, availability: e.target.value })} />
          </FormField>
        </section>

        <section className="space-y-4">
          <h2 className="text-sm font-semibold">Contact links</h2>
          <FormField label="Email">
            <input className={inputClassName} value={siteForm.email} onChange={(e) => setSiteForm({ ...siteForm, email: e.target.value })} />
          </FormField>
          <FormField label="LinkedIn URL">
            <input className={inputClassName} value={siteForm.linkedin} onChange={(e) => setSiteForm({ ...siteForm, linkedin: e.target.value })} />
          </FormField>
          <FormField label="GitHub URL">
            <input className={inputClassName} value={siteForm.github} onChange={(e) => setSiteForm({ ...siteForm, github: e.target.value })} />
          </FormField>
        </section>

        <section className="space-y-4">
          <h2 className="text-sm font-semibold">Contact section</h2>
          <FormField label="Section label">
            <input className={inputClassName} value={contactForm.label} onChange={(e) => setContactForm({ ...contactForm, label: e.target.value })} />
          </FormField>
          <FormField label="Headline">
            <input className={inputClassName} value={contactForm.headline} onChange={(e) => setContactForm({ ...contactForm, headline: e.target.value })} />
          </FormField>
          <FormField label="Headline accent word">
            <input className={inputClassName} value={contactForm.headlineAccent} onChange={(e) => setContactForm({ ...contactForm, headlineAccent: e.target.value })} />
          </FormField>
          <FormField label="Contact description">
            <textarea className={textareaClassName} value={contactForm.description} onChange={(e) => setContactForm({ ...contactForm, description: e.target.value })} />
          </FormField>
        </section>

        <section className="space-y-4">
          <h2 className="text-sm font-semibold">SEO</h2>
          <FormField label="Page title">
            <input className={inputClassName} value={siteForm.seoTitle} onChange={(e) => setSiteForm({ ...siteForm, seoTitle: e.target.value })} />
          </FormField>
          <FormField label="Page description">
            <textarea className={textareaClassName} value={siteForm.seoDescription} onChange={(e) => setSiteForm({ ...siteForm, seoDescription: e.target.value })} />
          </FormField>
        </section>
      </div>

      <SaveBar saving={saving} message={message} error={error} />
    </form>
  );
}
