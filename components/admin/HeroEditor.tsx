"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { FormField, inputClassName, textareaClassName } from "@/components/admin/FormField";
import { SaveBar } from "@/components/admin/SaveBar";
import { saveHeroAction } from "@/lib/actions/admin";
import type { HeroContent } from "@/lib/content/types";

export function HeroEditor({ initial }: { initial: HeroContent }) {
  const router = useRouter();
  const [form, setForm] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setMessage(null);
    setError(null);
    const result = await saveHeroAction(form);
    setSaving(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setMessage("Hero updated successfully.");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit}>
      <AdminPageHeader
        title="Hero"
        description="This text appears at the top of your homepage."
      />
      <div className="space-y-5">
        <FormField label="Eyebrow" hint="Small label above the headline">
          <input
            className={inputClassName}
            value={form.eyebrow}
            onChange={(e) => setForm({ ...form, eyebrow: e.target.value })}
          />
        </FormField>
        <FormField label="Headline (first line)">
          <input
            className={inputClassName}
            value={form.headlineLine1}
            onChange={(e) => setForm({ ...form, headlineLine1: e.target.value })}
          />
        </FormField>
        <FormField label="Headline (accent line)">
          <input
            className={inputClassName}
            value={form.headlineLine2}
            onChange={(e) => setForm({ ...form, headlineLine2: e.target.value })}
          />
        </FormField>
        <FormField label="Description">
          <textarea
            className={textareaClassName}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </FormField>
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label="Primary button text">
            <input
              className={inputClassName}
              value={form.primaryCtaLabel}
              onChange={(e) => setForm({ ...form, primaryCtaLabel: e.target.value })}
            />
          </FormField>
          <FormField label="Primary button link">
            <input
              className={inputClassName}
              value={form.primaryCtaHref}
              onChange={(e) => setForm({ ...form, primaryCtaHref: e.target.value })}
            />
          </FormField>
          <FormField label="Secondary button text">
            <input
              className={inputClassName}
              value={form.secondaryCtaLabel}
              onChange={(e) => setForm({ ...form, secondaryCtaLabel: e.target.value })}
            />
          </FormField>
          <FormField label="Secondary button link">
            <input
              className={inputClassName}
              value={form.secondaryCtaHref}
              onChange={(e) => setForm({ ...form, secondaryCtaHref: e.target.value })}
            />
          </FormField>
        </div>
      </div>
      <SaveBar saving={saving} message={message} error={error} />
    </form>
  );
}
