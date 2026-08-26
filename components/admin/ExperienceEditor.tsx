"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { FormField, inputClassName, textareaClassName } from "@/components/admin/FormField";
import { SaveBar } from "@/components/admin/SaveBar";
import {
  deleteExperienceAction,
  saveExperienceAction,
} from "@/lib/actions/admin";
import { arrayToLines, linesToArray, newId } from "@/lib/admin/utils";
import type { ExperienceItem } from "@/lib/content/types";

export function ExperienceEditor({
  initial,
}: {
  initial: ExperienceItem[];
}) {
  const router = useRouter();
  const [items, setItems] = useState(initial);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ExperienceItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function startNew() {
    const next: ExperienceItem = {
      id: newId(),
      sortOrder: items.length + 1,
      organization: "",
      role: "",
      date: "",
      project: "",
      description: "",
      skills: [],
    };
    setForm(next);
    setEditingId(next.id);
  }

  function startEdit(item: ExperienceItem) {
    setForm({ ...item });
    setEditingId(item.id);
  }

  async function handleSave(event: React.FormEvent) {
    event.preventDefault();
    if (!form) return;
    setSaving(true);
    setMessage(null);
    setError(null);
    const result = await saveExperienceAction(form);
    setSaving(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setItems((prev) => {
      const exists = prev.some((item) => item.id === form.id);
      if (exists) return prev.map((item) => (item.id === form.id ? form : item));
      return [...prev, form].sort((a, b) => a.sortOrder - b.sortOrder);
    });
    setMessage("Experience saved.");
    setEditingId(null);
    setForm(null);
    router.refresh();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this experience entry? This cannot be undone.")) return;
    const result = await deleteExperienceAction(id);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setItems((prev) => prev.filter((item) => item.id !== id));
    setMessage("Experience deleted.");
    router.refresh();
  }

  return (
    <div>
      <AdminPageHeader
        title="Experience"
        description="Add or edit your internships and learning experiences."
      />
      <button
        type="button"
        onClick={startNew}
        className="mb-6 inline-flex h-10 items-center rounded-md bg-accent px-4 text-sm font-semibold text-background"
      >
        Add experience
      </button>

      <div className="space-y-4">
        {items.map((item) => (
          <article key={item.id} className="rounded-lg border border-line bg-surface p-4">
            <h2 className="font-medium">{item.role}</h2>
            <p className="text-sm text-muted">{item.organization}</p>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => startEdit(item)}
                className="rounded-md border border-line px-3 py-1.5 text-sm"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                className="rounded-md border border-line px-3 py-1.5 text-sm text-red-300"
              >
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>

      {form ? (
        <form onSubmit={handleSave} className="mt-8 space-y-4 rounded-lg border border-line p-4">
          <h3 className="font-medium">{editingId ? "Edit experience" : "New experience"}</h3>
          <FormField label="Role">
            <input className={inputClassName} value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
          </FormField>
          <FormField label="Organization">
            <input className={inputClassName} value={form.organization} onChange={(e) => setForm({ ...form, organization: e.target.value })} />
          </FormField>
          <FormField label="Date">
            <input className={inputClassName} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          </FormField>
          <FormField label="Project / topic (optional)">
            <input className={inputClassName} value={form.project ?? ""} onChange={(e) => setForm({ ...form, project: e.target.value })} />
          </FormField>
          <FormField label="Description">
            <textarea className={textareaClassName} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </FormField>
          <FormField label="Skills" hint="One skill per line">
            <textarea
              className={textareaClassName}
              value={arrayToLines(form.skills)}
              onChange={(e) => setForm({ ...form, skills: linesToArray(e.target.value) })}
            />
          </FormField>
          <SaveBar
            saving={saving}
            message={message}
            error={error}
            onCancel={() => {
              setForm(null);
              setEditingId(null);
            }}
          />
        </form>
      ) : null}
    </div>
  );
}
