"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { FormField, inputClassName, textareaClassName } from "@/components/admin/FormField";
import { SaveBar } from "@/components/admin/SaveBar";
import { saveAboutAction } from "@/lib/actions/admin";
import { arrayToLines, linesToArray } from "@/lib/admin/utils";
import type { AboutContent } from "@/lib/content/types";

export function AboutEditor({ initial }: { initial: AboutContent }) {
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
    const result = await saveAboutAction(form);
    setSaving(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setMessage("About section updated.");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit}>
      <AdminPageHeader
        title="About"
        description="Edit your about section heading, paragraphs, and profile facts."
      />
      <div className="space-y-5">
        <FormField label="Section label">
          <input
            className={inputClassName}
            value={form.label}
            onChange={(e) => setForm({ ...form, label: e.target.value })}
          />
        </FormField>
        <FormField label="Headline">
          <input
            className={inputClassName}
            value={form.headline}
            onChange={(e) => setForm({ ...form, headline: e.target.value })}
          />
        </FormField>
        <FormField label="Paragraphs" hint="One paragraph per line">
          <textarea
            className={textareaClassName}
            value={arrayToLines(form.paragraphs)}
            onChange={(e) =>
              setForm({ ...form, paragraphs: linesToArray(e.target.value) })
            }
          />
        </FormField>
        <FormField label="Education facts" hint="One item per line">
          <textarea
            className={textareaClassName}
            value={arrayToLines(form.education)}
            onChange={(e) =>
              setForm({ ...form, education: linesToArray(e.target.value) })
            }
          />
        </FormField>
        <FormField label="Focus areas" hint="One item per line">
          <textarea
            className={textareaClassName}
            value={arrayToLines(form.focus)}
            onChange={(e) => setForm({ ...form, focus: linesToArray(e.target.value) })}
          />
        </FormField>
        <FormField label="Career direction" hint="One item per line">
          <textarea
            className={textareaClassName}
            value={arrayToLines(form.career)}
            onChange={(e) => setForm({ ...form, career: linesToArray(e.target.value) })}
          />
        </FormField>
      </div>
      <SaveBar saving={saving} message={message} error={error} />
    </form>
  );
}
