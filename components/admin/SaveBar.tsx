"use client";

export function SaveBar({
  saving,
  message,
  error,
  onCancel,
}: {
  saving: boolean;
  message?: string | null;
  error?: string | null;
  onCancel?: () => void;
}) {
  return (
    <div className="sticky bottom-0 mt-8 border-t border-line bg-background/95 py-4 backdrop-blur">
      {message ? (
        <p className="mb-3 text-sm text-accent" role="status">
          {message}
        </p>
      ) : null}
      {error ? (
        <p className="mb-3 text-sm text-red-400" role="alert">
          {error}
        </p>
      ) : null}
      <div className="flex flex-col gap-2 sm:flex-row">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex h-11 items-center justify-center rounded-md bg-accent px-5 text-sm font-semibold text-background disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save changes"}
        </button>
        {onCancel ? (
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex h-11 items-center justify-center rounded-md border border-line px-5 text-sm text-foreground"
          >
            Cancel
          </button>
        ) : null}
      </div>
    </div>
  );
}
