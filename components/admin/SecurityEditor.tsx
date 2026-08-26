"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { FormField, inputClassName, textareaClassName } from "@/components/admin/FormField";
import { SaveBar } from "@/components/admin/SaveBar";
import {
  deleteSecurityAreaAction,
  saveSecurityLabAction,
} from "@/lib/actions/admin";
import { arrayToLines, linesToArray, newId } from "@/lib/admin/utils";
import type { SecurityLabContent } from "@/lib/content/types";

export function SecurityEditor({ initial }: { initial: SecurityLabContent }) {
  const router = useRouter();
  const [intro, setIntro] = useState(initial.intro);
  const [areas, setAreas] = useState(initial.areas);
  const [form, setForm] = useState<(typeof initial.areas)[number] | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function startNew() {
    setForm({
      id: newId(),
      sortOrder: areas.length + 1,
      title: "",
      topics: [],
    });
  }

  async function handleSave(event: React.FormEvent) {
    event.preventDefault();
    const nextAreas = form
      ? areas.some((area) => area.id === form.id)
        ? areas.map((area) => (area.id === form.id ? form : area))
        : [...areas, form].sort((a, b) => a.sortOrder - b.sortOrder)
      : areas;

    setSaving(true);
    setMessage(null);
    setError(null);
    const result = await saveSecurityLabAction(intro, nextAreas);
    setSaving(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setAreas(nextAreas);
    setMessage("Security learning section saved.");
    setForm(null);
    router.refresh();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this learning area? This cannot be undone.")) return;
    const result = await deleteSecurityAreaAction(id);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setAreas((prev) => prev.filter((area) => area.id !== id));
    setMessage("Learning area deleted.");
    router.refresh();
  }

  return (
    <form onSubmit={handleSave}>
      <AdminPageHeader
        title="Security Learning"
        description="Edit learning areas shown in your Security Lab section."
      />
      <FormField label="Section introduction">
        <textarea className={textareaClassName} value={intro} onChange={(e) => setIntro(e.target.value)} />
      </FormField>

      <button
        type="button"
        onClick={startNew}
        className="mb-6 inline-flex h-10 items-center rounded-md bg-accent px-4 text-sm font-semibold text-background"
      >
        Add learning area
      </button>

      <div className="space-y-4">
        {areas.map((area) => (
          <article key={area.id} className="rounded-lg border border-line bg-surface p-4">
            <h2 className="font-medium">{area.title}</h2>
            <p className="mt-1 text-sm text-muted">{area.topics.join(", ")}</p>
            <div className="mt-3 flex gap-2">
              <button type="button" onClick={() => setForm({ ...area })} className="rounded-md border border-line px-3 py-1.5 text-sm">
                Edit
              </button>
              <button type="button" onClick={() => handleDelete(area.id)} className="rounded-md border border-line px-3 py-1.5 text-sm text-red-300">
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>

      {form ? (
        <div className="mt-8 space-y-4 rounded-lg border border-line p-4">
          <FormField label="Area title">
            <input className={inputClassName} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </FormField>
          <FormField label="Topics" hint="One topic per line">
            <textarea
              className={textareaClassName}
              value={arrayToLines(form.topics)}
              onChange={(e) => setForm({ ...form, topics: linesToArray(e.target.value) })}
            />
          </FormField>
        </div>
      ) : null}

      <SaveBar saving={saving} message={message} error={error} />
    </form>
  );
}
