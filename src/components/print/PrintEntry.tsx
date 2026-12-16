import type { ReactNode } from "react";

type PrintEntryProps = { title: string; note?: string; period?: string; children: ReactNode };

export function PrintEntry({ title, note, period, children }: PrintEntryProps) {
  return (
    <li className="break-inside-avoid border-b border-line py-5 last:border-b-0 print:py-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="text-[1.125rem] leading-snug font-bold tracking-[-0.03em] text-ink">
          {title}
          {note ? <span className="ml-2 text-[0.9375rem] font-medium text-ink-subtle">{note}</span> : null}
        </h3>
        {period ? <span className="text-[0.875rem] whitespace-nowrap text-ink-subtle">{period}</span> : null}
      </div>
      {children}
    </li>
  );
}
