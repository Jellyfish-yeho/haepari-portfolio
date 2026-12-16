import { projectTitle } from "@/content";
import type { CaseMeta } from "@/types/content";

export function CaseHeader({ meta }: { meta: CaseMeta }) {
  const facts = [
    { term: "프로젝트", value: projectTitle(meta.project, "ko") },
    { term: "기간", value: meta.period },
    { term: "역할", value: meta.role },
    { term: "스택", value: meta.stack.join(" / ") },
  ].filter((f): f is { term: string; value: string } => Boolean(f.value));
  return (
    <header>
      <h2 className="max-w-[20em] text-[clamp(1.5rem,3vw,2.125rem)] leading-[1.3] font-bold tracking-[-0.045em] text-ink print:max-w-none">
        {meta.title}
      </h2>
      <dl className="mt-6 grid gap-x-8 gap-y-3 border-t border-ink pt-6 text-[0.9375rem] min-[600px]:grid-cols-2 min-[1024px]:grid-cols-4 print:mt-4 print:gap-y-2 print:pt-4">
        {facts.map((f) => (
          <div key={f.term}>
            <dt className="font-pixel text-xs text-ink-subtle">{f.term}</dt>
            <dd className="mt-1 font-semibold text-ink">{f.value}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}
