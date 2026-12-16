import type { ReactNode } from "react";
import { caseSections } from "@/content/case-sections";
import type { CaseSectionId } from "@/types/content";

export function CaseSection({ id, children }: { id: CaseSectionId; children: ReactNode }) {
  const section = caseSections.find((s) => s.id === id);
  if (!section) throw new Error(`Unknown case section: ${id}`);
  return (
    <div className="border-t border-line py-7 first:border-t-0 first:pt-0 min-[860px]:grid min-[860px]:grid-cols-[160px_minmax(0,1fr)] min-[860px]:gap-8 print:block print:py-4 print:first:pt-0">
      <h3 className="text-[1.125rem] leading-snug font-bold tracking-[-0.04em] text-ink">
        {section.title}
      </h3>
      <div className="mt-2 grid min-w-0 gap-3 min-[860px]:mt-0 print:mt-2">{children}</div>
    </div>
  );
}
