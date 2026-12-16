import type { ReactNode } from "react";

export function Figure({ caption, label, children }: { caption: string; label?: string; children: ReactNode }) {
  return (
    <figure className="grid gap-3">
      <div role={label ? "img" : undefined} aria-label={label} className="overflow-x-auto rounded-xl bg-surface p-5 shadow-[inset_0_0_0_1px_var(--color-line)]">
        {children}
      </div>
      <figcaption className="text-sm text-ink-subtle">{caption}</figcaption>
    </figure>
  );
}
