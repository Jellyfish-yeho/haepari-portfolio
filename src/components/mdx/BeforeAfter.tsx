import type { ReactNode } from "react";

export function BeforeAfter({ before, after }: { before: ReactNode; after: ReactNode }) {
  return (
    <div className="grid gap-4 min-[860px]:grid-cols-2">
      <div className="rounded-xl bg-surface p-5 shadow-[inset_0_0_0_1px_var(--color-line)]">
        <p className="font-pixel text-xs text-ink-subtle">Before</p>
        <div className="mt-2 text-[0.9375rem] text-ink-muted">{before}</div>
      </div>
      <div className="rounded-xl bg-surface p-5 shadow-[inset_0_0_0_1.5px_var(--color-accent)]">
        <p className="font-pixel text-xs text-accent">After</p>
        <div className="mt-2 text-[0.9375rem] text-ink-muted">{after}</div>
      </div>
    </div>
  );
}
