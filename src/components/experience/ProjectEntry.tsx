import Link from "next/link";
import { uiText, type Locale } from "@/content/ui-text";
import type { Project } from "@/types/content";

export function ProjectEntry({ project, locale }: { project: Project; locale: Locale }) {
  const t = uiText[locale];
  const caseSlug = project.highlight?.caseSlug;
  const period = project.period ?? (project.foundation ? t.foundation : null);
  return (
    <li className="grid gap-2 border-b border-line py-8 min-[860px]:grid-cols-[220px_1fr] min-[860px]:gap-6">
      {period ? <span className="pt-1.5 font-pixel text-[0.8125rem] text-ink-subtle">{period}</span> : null}
      <div className="min-w-0 min-[860px]:col-start-2">
        <h3 className="text-[1.3125rem] leading-snug font-bold tracking-[-0.035em] text-ink">{project.title}</h3>
        {project.description ? <p className="mt-1.5 text-[0.9375rem] text-ink-muted">{project.description}</p> : null}
        <dl className="mt-4 grid gap-2 text-[0.9375rem] min-[600px]:grid-cols-[5.5rem_1fr] min-[600px]:gap-x-4">
          {project.team ? (
            <>
              <dt className="font-semibold text-ink-subtle">{t.team}</dt>
              <dd className="text-ink-muted max-[599px]:mb-1">{project.team}</dd>
            </>
          ) : null}
          {project.stack.length > 0 ? (
            <>
              <dt className="font-semibold text-ink-subtle">{t.stack}</dt>
              <dd className="text-ink-muted max-[599px]:mb-1">{project.stack.join(" / ")}</dd>
            </>
          ) : null}
          <dt className="font-semibold text-ink-subtle">{t.scope}</dt>
          <dd className="text-ink-muted">{project.scope}</dd>
        </dl>
        {project.highlight && caseSlug ? (
          <Link
            href={`/cases#${caseSlug}`}
            prefetch={true}
            hrefLang={locale === "en" ? "ko" : undefined}
            className="group mt-5 block rounded-xl bg-surface px-5 py-4 shadow-[inset_0_0_0_1px_var(--color-line)] hover:shadow-[inset_0_0_0_1.5px_var(--color-accent)]"
          >
            <span className="block font-semibold text-ink">{project.highlight.title}</span>
            <span className="mt-1 block font-pixel text-xs text-accent group-hover:underline print:hidden">
              {t.readCase}
              {t.koreanMark ? <span className="ml-1.5 text-ink-subtle">{t.koreanMark}</span> : null}
            </span>
          </Link>
        ) : project.highlight ? (
          <p className="mt-5 rounded-xl bg-surface px-5 py-4 shadow-[inset_0_0_0_1px_var(--color-line)] font-semibold text-ink">{project.highlight.title}</p>
        ) : null}
        {project.points?.length ? (
          <ul className="mt-4 grid gap-1.5 text-[0.9375rem] text-ink-muted">
            {project.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </li>
  );
}
