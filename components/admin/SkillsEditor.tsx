"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { FormField, inputClassName, textareaClassName } from "@/components/admin/FormField";
import { SaveBar } from "@/components/admin/SaveBar";
import { deleteSkillGroupAction, saveSkillGroupsAction } from "@/lib/actions/admin";
import { arrayToLines, linesToArray, newId } from "@/lib/admin/utils";
import type { SkillGroup } from "@/lib/content/types";

export function SkillsEditor({ initial }: { initial: SkillGroup[] }) {
  const router = useRouter();
  const [groups, setGroups] = useState(initial);
  const [form, setForm] = useState<SkillGroup | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function startNew() {
    setForm({
      id: newId(),
      sortOrder: groups.length + 1,
      title: "",
      items: [],
    });
  }

  async function handleSave(event: React.FormEvent) {
    event.preventDefault();
    if (!form) return;
    setSaving(true);
    setMessage(null);
    setError(null);
    const nextGroups = (() => {
      const exists = groups.some((group) => group.id === form.id);
      if (exists) return groups.map((group) => (group.id === form.id ? form : group));
      return [...groups, form].sort((a, b) => a.sortOrder - b.sortOrder);
    })();
    const result = await saveSkillGroupsAction(nextGroups);
    setSaving(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setGroups(nextGroups);
    setMessage("Skills saved.");
    setForm(null);
    router.refresh();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this skill category? This cannot be undone.")) return;
    const result = await deleteSkillGroupAction(id);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setGroups((prev) => prev.filter((group) => group.id !== id));
    setMessage("Skill category deleted.");
    router.refresh();
  }

  return (
    <div>
      <AdminPageHeader
        title="Skills"
        description="Organize your skills into simple categories."
      />
      <button
        type="button"
        onClick={startNew}
        className="mb-6 inline-flex h-10 items-center rounded-md bg-accent px-4 text-sm font-semibold text-background"
      >
        Add category
      </button>

      <div className="space-y-4">
        {groups.map((group) => (
          <article key={group.id} className="rounded-lg border border-line bg-surface p-4">
            <h2 className="font-medium">{group.title}</h2>
            <p className="mt-1 text-sm text-muted">{group.items.join(", ")}</p>
            <div className="mt-3 flex gap-2">
              <button type="button" onClick={() => setForm({ ...group })} className="rounded-md border border-line px-3 py-1.5 text-sm">
                Edit
              </button>
              <button type="button" onClick={() => handleDelete(group.id)} className="rounded-md border border-line px-3 py-1.5 text-sm text-red-300">
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>

      {form ? (
        <form onSubmit={handleSave} className="mt-8 space-y-4 rounded-lg border border-line p-4">
          <FormField label="Category name">
            <input className={inputClassName} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </FormField>
          <FormField label="Skills" hint="One skill per line">
            <textarea
              className={textareaClassName}
              value={arrayToLines(form.items)}
              onChange={(e) => setForm({ ...form, items: linesToArray(e.target.value) })}
            />
          </FormField>
          <SaveBar saving={saving} message={message} error={error} onCancel={() => setForm(null)} />
        </form>
      ) : null}
    </div>
  );
}
