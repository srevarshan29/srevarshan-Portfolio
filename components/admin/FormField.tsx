export function FormField({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-foreground">{label}</span>
      {hint ? <span className="mb-2 block text-xs text-muted">{hint}</span> : null}
      {children}
    </label>
  );
}

export const inputClassName =
  "mt-1 w-full rounded-md border border-line bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-line-accent";

export const textareaClassName =
  "mt-1 min-h-28 w-full rounded-md border border-line bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-line-accent";
