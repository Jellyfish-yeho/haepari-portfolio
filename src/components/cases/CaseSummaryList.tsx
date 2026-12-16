import Link from "next/link";
import { projectTitle } from "@/content";
import { uiText, type Locale } from "@/content/ui-text";
import type { CaseMeta } from "@/types/content";

export function CaseSummaryList({ items, locale }: { items: CaseMeta[]; locale: Locale }) {
  const t = uiText[locale];
  return (
    <ul className="group/list mt-9 border-t border-ink">
      {items.map((c) => (
        <li key={c.slug} className="border-b border-line">
          <Link
            href={`/cases#${c.slug}`}
            prefetch={true}
            hrefLang={locale === "en" ? "ko" : undefined}
            className="group/row grid gap-1.5 py-[30px] min-[860px]:grid-cols-[220px_1fr_120px] min-[860px]:items-baseline min-[860px]:gap-6"
          >
            <span className="text-sm font-semibold text-ink-subtle">{projectTitle(c.project, locale)}</span>
            <span>
              <h3 className="text-[clamp(1.375rem,2.6vw,2.125rem)] leading-[1.3] font-bold tracking-[-0.045em] text-ink transition-[color,transform] duration-200 group-hover/list:text-ink-subtle group-hover/row:translate-x-2 group-hover/row:text-ink! group-focus-visible/row:translate-x-2 group-focus-visible/row:text-ink!">
                {c.title}
                {t.koreanMark ? (
                  <span className="ml-2 align-middle text-[0.875rem] font-medium tracking-normal text-ink-subtle">
                    {t.koreanMark}
                  </span>
                ) : null}
              </h3>
              <span className="mt-2 block max-w-[34rem] text-[0.9375rem] text-ink-muted">{c.summary}</span>
            </span>
            <span className="font-pixel text-xs text-ink-subtle group-hover/row:text-accent min-[860px]:text-right">
              {t.readCase}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
