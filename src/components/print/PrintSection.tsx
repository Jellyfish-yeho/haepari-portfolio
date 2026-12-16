import type { ReactNode } from "react";

export function PrintSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-12 print:mt-8">
      <h2 id={id} className="border-b border-ink pb-2 text-[1.5rem] leading-snug font-bold tracking-[-0.04em] text-ink">
        {title}
      </h2>
      {children}
    </section>
  );
}
