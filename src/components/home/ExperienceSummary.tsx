import Link from "next/link";
import { content, experiencePath } from "@/content";
import { uiText, type Locale } from "@/content/ui-text";
import { SectionLabel } from "./SectionLabel";
import { SkillSummary } from "./SkillSummary";

export function ExperienceSummary({ locale }: { locale: Locale }) {
  const { company, projects, previous } = content[locale].experience;
  const t = uiText[locale];
  return (
    <section aria-labelledby="exp" className="pb-[104px]">
      <SectionLabel id="exp">{t.experience}</SectionLabel>
      <ol className="mt-9 border-t border-ink">
        <li className="grid gap-1.5 border-b border-line py-[26px] min-[860px]:grid-cols-[220px_1fr] min-[860px]:gap-6">
          <span className="pt-1 font-pixel text-[0.8125rem] text-ink-subtle">{company.period}</span>
          <div>
            <h3 className="text-[1.3125rem] font-bold tracking-[-0.035em] text-ink">
              {company.name} <span className="ml-1.5 text-[0.9375rem] font-medium text-ink-subtle">{company.role}</span>
            </h3>
            <ul className="mt-3 grid gap-1.5 text-[0.9375rem] text-ink-muted">
              {projects.map((p) => (
                <li key={p.id}>
                  <b className="font-semibold text-ink">{p.title}</b>
                  {p.period ? <span className="ml-2 text-ink-subtle">{p.period}</span> : null}
                </li>
              ))}
            </ul>
          </div>
        </li>
        {previous.map((job) => (
          <li
            key={job.name}
            className="grid gap-1.5 border-b border-line py-[26px] min-[860px]:grid-cols-[220px_1fr] min-[860px]:gap-6"
          >
            <span className="pt-1 font-pixel text-[0.8125rem] text-ink-subtle">{job.period}</span>
            <div>
              <h3 className="text-[1.3125rem] font-bold tracking-[-0.035em] text-ink">
                {job.name} <span className="ml-1.5 text-[0.9375rem] font-medium text-ink-subtle">{job.role}</span>
              </h3>
              <ul className="mt-3 grid gap-1.5 text-[0.9375rem] text-ink-muted">
                {job.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      <SkillSummary locale={locale} />
      <p className="mt-8 text-[0.9375rem] font-semibold text-ink-muted">
        <Link href={experiencePath(locale)} className="border-b-[1.5px] border-line hover:border-accent hover:text-ink">
          {t.experienceMore}
        </Link>
      </p>
    </section>
  );
}
