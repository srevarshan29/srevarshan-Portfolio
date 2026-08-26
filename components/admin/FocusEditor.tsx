"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { FormField, textareaClassName } from "@/components/admin/FormField";
import { SaveBar } from "@/components/admin/SaveBar";
import { saveFocusItemsAction } from "@/lib/actions/admin";
import { arrayToLines, linesToArray } from "@/lib/admin/utils";

export function FocusEditor({ initial }: { initial: string[] }) {
  const router = useRouter();
  const [items, setItems] = useState(arrayToLines(initial));
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setMessage(null);
    setError(null);
    const result = await saveFocusItemsAction(linesToArray(items));
    setSaving(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setMessage("Current focus updated.");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit}>
      <AdminPageHeader
        title="Current Focus"
        description="List the areas you are currently focused on. One item per line."
      />
      <FormField label="Focus items" hint="One item per line">
        <textarea className={textareaClassName} value={items} onChange={(e) => setItems(e.target.value)} />
      </FormField>
      <SaveBar saving={saving} message={message} error={error} />
    </form>
  );
}
