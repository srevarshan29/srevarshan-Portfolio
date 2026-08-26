"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { FormField, inputClassName, textareaClassName } from "@/components/admin/FormField";
import { SaveBar } from "@/components/admin/SaveBar";
import { deleteProjectAction, saveProjectAction } from "@/lib/actions/admin";
import { arrayToLines, linesToArray, newId } from "@/lib/admin/utils";
import type { Project, ProjectVisualKey } from "@/lib/content/types";

const visualOptions: { value: ProjectVisualKey; label: string }[] = [
  { value: "deepshield", label: "DeepShield abstract visual" },
  { value: "gym", label: "Gym platform abstract visual" },
  { value: "none", label: "No visual" },
];

export function ProjectsEditor({ initial }: { initial: Project[] }) {
  const router = useRouter();
  const [items, setItems] = useState(initial);
  const [form, setForm] = useState<Project | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function startNew() {
    setForm({
      id: newId(),
      sortOrder: items.length + 1,
      title: "",
      subtitle: "",
      description: "",
      highlights: [],
      technologies: [],
      ctaLabel: "View Case Study",
      projectUrl: "",
      githubUrl: "",
      visual: "none",
      featured: true,
    });
  }

  function startEdit(item: Project) {
    setForm({ ...item });
  }

  async function handleSave(event: React.FormEvent) {
    event.preventDefault();
    if (!form) return;
    setSaving(true);
    setMessage(null);
    setError(null);
    const result = await saveProjectAction({
      ...form,
      projectUrl: form.projectUrl || null,
      githubUrl: form.githubUrl || null,
    });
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
    setMessage("Project saved.");
    setForm(null);
    router.refresh();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this project? This cannot be undone.")) return;
    const result = await deleteProjectAction(id);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setItems((prev) => prev.filter((item) => item.id !== id));
    setMessage("Project deleted.");
    router.refresh();
  }

  return (
    <div>
      <AdminPageHeader
        title="Projects"
        description="Manage your featured projects shown on the homepage."
      />
      <button
        type="button"
        onClick={startNew}
        className="mb-6 inline-flex h-10 items-center rounded-md bg-accent px-4 text-sm font-semibold text-background"
      >
        Add project
      </button>

      <div className="space-y-4">
        {items.map((item) => (
          <article key={item.id} className="rounded-lg border border-line bg-surface p-4">
            <h2 className="font-medium">{item.title}</h2>
            <p className="text-sm text-muted">{item.subtitle}</p>
            <div className="mt-3 flex gap-2">
              <button type="button" onClick={() => startEdit(item)} className="rounded-md border border-line px-3 py-1.5 text-sm">
                Edit
              </button>
              <button type="button" onClick={() => handleDelete(item.id)} className="rounded-md border border-line px-3 py-1.5 text-sm text-red-300">
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>

      {form ? (
        <form onSubmit={handleSave} className="mt-8 space-y-4 rounded-lg border border-line p-4">
          <FormField label="Title">
            <input className={inputClassName} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </FormField>
          <FormField label="Subtitle">
            <input className={inputClassName} value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} />
          </FormField>
          <FormField label="Description">
            <textarea className={textareaClassName} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </FormField>
          <FormField label="Case study highlights" hint="One bullet per line">
            <textarea
              className={textareaClassName}
              value={arrayToLines(form.highlights)}
              onChange={(e) => setForm({ ...form, highlights: linesToArray(e.target.value) })}
            />
          </FormField>
          <FormField label="Technologies" hint="One technology per line">
            <textarea
              className={textareaClassName}
              value={arrayToLines(form.technologies)}
              onChange={(e) => setForm({ ...form, technologies: linesToArray(e.target.value) })}
            />
          </FormField>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Button text">
              <input className={inputClassName} value={form.ctaLabel} onChange={(e) => setForm({ ...form, ctaLabel: e.target.value })} />
            </FormField>
            <FormField label="Visual style">
              <select
                className={inputClassName}
                value={form.visual}
                onChange={(e) => setForm({ ...form, visual: e.target.value as ProjectVisualKey })}
              >
                {visualOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </FormField>
            <FormField label="Project URL (optional)">
              <input className={inputClassName} value={form.projectUrl ?? ""} onChange={(e) => setForm({ ...form, projectUrl: e.target.value })} />
            </FormField>
            <FormField label="GitHub URL (optional)">
              <input className={inputClassName} value={form.githubUrl ?? ""} onChange={(e) => setForm({ ...form, githubUrl: e.target.value })} />
            </FormField>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm({ ...form, featured: e.target.checked })}
            />
            Featured project
          </label>
          <SaveBar
            saving={saving}
            message={message}
            error={error}
            onCancel={() => setForm(null)}
          />
        </form>
      ) : null}
    </div>
  );
}
