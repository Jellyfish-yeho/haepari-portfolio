import { experience } from "@/content/experience";
import { uiText } from "@/content/ui-text";
import type { Project } from "@/types/content";
import { PrintEntry } from "./PrintEntry";
import { PrintList } from "./PrintList";
import { PrintSection } from "./PrintSection";

function ProjectFacts({ project }: { project: Project }) {
  const t = uiText.ko;
  const facts = [
    { term: t.team, value: project.team },
    { term: t.stack, value: project.stack.join(" / ") },
    { term: t.scope, value: project.scope },
  ].filter((f): f is { term: string; value: string } => Boolean(f.value));
  return (
    <dl className="mt-2 grid grid-cols-[4.5rem_1fr] gap-x-3 gap-y-1 text-[0.9375rem]">
      {facts.map((f) => (
        <div key={f.term} className="contents">
          <dt className="font-semibold text-ink-subtle">{f.term}</dt>
          <dd className="text-ink-muted">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function PrintExperience() {
  const { company, projects } = experience;
  return (
    <PrintSection id="print-experience" title={uiText.ko.experience}>
      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-4">
        <p className="text-[1.25rem] font-bold tracking-[-0.03em] text-ink">
          {company.name} <span className="ml-1 text-[0.9375rem] font-medium text-ink-subtle">{company.role}</span>
        </p>
        <span className="text-[0.875rem] whitespace-nowrap text-ink-subtle">{company.period}</span>
      </div>
      <p className="mt-1 text-[0.9375rem] text-ink-muted">{company.summary}</p>
      <ol className="mt-4 border-t border-line">
        {projects.map((p) => (
          <PrintEntry key={p.id} title={p.title} period={p.period}>
            {p.description ? <p className="mt-1 text-[0.9375rem] text-ink-muted">{p.description}</p> : null}
            <ProjectFacts project={p} />
            {p.points?.length ? <PrintList items={p.points} /> : null}
          </PrintEntry>
        ))}
      </ol>
    </PrintSection>
  );
}
