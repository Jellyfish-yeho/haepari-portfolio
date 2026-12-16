import type { ReactNode } from "react";

export function Callout({ children }: { children: ReactNode }) {
  return (
    <aside className="rounded-xl border-l-[3px] border-accent bg-surface px-5 py-4 text-[0.9375rem] text-ink-muted [&>p+p]:mt-2">
      {children}
    </aside>
  );
}
