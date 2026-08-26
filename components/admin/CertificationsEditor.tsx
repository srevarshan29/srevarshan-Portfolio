"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { FormField, inputClassName } from "@/components/admin/FormField";
import { SaveBar } from "@/components/admin/SaveBar";
import {
  deleteCertificationAction,
  saveCertificationAction,
} from "@/lib/actions/admin";
import { newId } from "@/lib/admin/utils";
import type { Certification, CertificationStatus } from "@/lib/content/types";

export function CertificationsEditor({
  initial,
}: {
  initial: Certification[];
}) {
  const router = useRouter();
  const [items, setItems] = useState(initial);
  const [form, setForm] = useState<Certification | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function startNew() {
    setForm({
      id: newId(),
      sortOrder: items.length + 1,
      title: "",
      provider: "",
      program: "",
      date: "",
      status: "completed",
      credentialUrl: "",
    });
  }

  async function handleSave(event: React.FormEvent) {
    event.preventDefault();
    if (!form) return;
    setSaving(true);
    setMessage(null);
    setError(null);
    const result = await saveCertificationAction({
      ...form,
      program: form.program || null,
      date: form.date || null,
      credentialUrl: form.credentialUrl || null,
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
    setMessage("Certification saved.");
    setForm(null);
    router.refresh();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this certification? This cannot be undone.")) return;
    const result = await deleteCertificationAction(id);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setItems((prev) => prev.filter((item) => item.id !== id));
    setMessage("Certification deleted.");
    router.refresh();
  }

  return (
    <div>
      <AdminPageHeader
        title="Certifications"
        description="Add or update certifications. Change CPT to Completed when you pass."
      />
      <button
        type="button"
        onClick={startNew}
        className="mb-6 inline-flex h-10 items-center rounded-md bg-accent px-4 text-sm font-semibold text-background"
      >
        Add certification
      </button>

      <div className="space-y-4">
        {items.map((item) => (
          <article key={item.id} className="rounded-lg border border-line bg-surface p-4">
            <h2 className="font-medium">{item.title}</h2>
            <p className="text-sm text-muted">
              {item.status === "in-progress" ? "In Progress" : "Completed"}
            </p>
            <div className="mt-3 flex gap-2">
              <button type="button" onClick={() => setForm({ ...item })} className="rounded-md border border-line px-3 py-1.5 text-sm">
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
          <FormField label="Provider">
            <input className={inputClassName} value={form.provider} onChange={(e) => setForm({ ...form, provider: e.target.value })} />
          </FormField>
          <FormField label="Program (optional)">
            <input className={inputClassName} value={form.program ?? ""} onChange={(e) => setForm({ ...form, program: e.target.value })} />
          </FormField>
          <FormField label="Date (optional)">
            <input className={inputClassName} value={form.date ?? ""} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          </FormField>
          <FormField label="Status">
            <select
              className={inputClassName}
              value={form.status}
              onChange={(e) =>
                setForm({ ...form, status: e.target.value as CertificationStatus })
              }
            >
              <option value="completed">Completed</option>
              <option value="in-progress">In Progress</option>
            </select>
          </FormField>
          <FormField label="Credential URL (optional)">
            <input className={inputClassName} value={form.credentialUrl ?? ""} onChange={(e) => setForm({ ...form, credentialUrl: e.target.value })} />
          </FormField>
          <SaveBar saving={saving} message={message} error={error} onCancel={() => setForm(null)} />
        </form>
      ) : null}
    </div>
  );
}
