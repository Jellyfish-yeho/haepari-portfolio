import { SectionHeading } from "@/components/ui/SectionHeading";
import { content } from "@/content";
import { uiText, type Locale } from "@/content/ui-text";
import { ProjectEntry } from "./ProjectEntry";
import { SkillUsageList } from "./SkillUsageList";

export function ExperienceView({ locale }: { locale: Locale }) {
  const { company, projects, collaboration, otherProjects, previous, education } = content[locale].experience;
  const t = uiText[locale];
  const companyTitle = locale === "en" ? `${company.role} at ${company.name}` : `${company.name} ${company.role}`;
  return (
    <div className="mx-auto max-w-[1160px] px-[22px] pt-20 pb-28 min-[860px]:px-10 print:p-0">
      <p className="font-pixel text-[0.8125rem] text-accent">{t.experience}</p>
      <h1 className="mt-3 text-[clamp(1.875rem,4vw,3rem)] leading-[1.25] font-[780] tracking-[-0.045em] text-ink">
        {t.experienceTitle}
      </h1>

      <section aria-labelledby="company" className="mt-16">
        <SectionHeading label={company.period} title={companyTitle} id="company" />
        <p className="mt-4 max-w-[40rem] text-[1rem] text-ink-muted">{company.summary}</p>
        <ol className="mt-8 border-t border-ink">
          {projects.map((p) => (
            <ProjectEntry key={p.id} project={p} locale={locale} />
          ))}
        </ol>
      </section>

      {collaboration.length > 0 ? (
        <section aria-labelledby="collaboration" className="mt-24">
          <SectionHeading label={t.collaboration.label} title={t.collaboration.title} id="collaboration" />
          <ul className="mt-6 grid max-w-[40rem] list-disc gap-2 pl-5 text-[0.9375rem] text-ink-muted marker:text-line">
            {collaboration.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ) : null}

      {otherProjects.length > 0 ? (
        <section aria-labelledby="other-projects" className="mt-24">
          <SectionHeading label={t.otherProjects.label} title={t.otherProjects.title} id="other-projects" />
          <ul className="mt-6 border-t border-ink">
            {otherProjects.map((p) => (
              <li
                key={p.title}
                className="grid gap-1.5 border-b border-line py-5 min-[860px]:grid-cols-[220px_1fr] min-[860px]:gap-6"
              >
                <h3 className="text-[1.0625rem] font-bold tracking-[-0.02em] text-ink">
                  {p.title}
                  {p.stack ? <span className="ml-2 text-[0.875rem] font-medium text-ink-subtle">{p.stack}</span> : null}
                </h3>
                <p className="text-[0.9375rem] text-ink-muted">{p.description}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {previous.length > 0 ? (
        <section aria-labelledby="previous" className="mt-24">
          <SectionHeading label={t.previous.label} title={t.previous.title} id="previous" />
          <ul className="mt-6 border-t border-ink">
            {previous.map((job) => (
              <li
                key={job.name}
                className="grid gap-1.5 border-b border-line py-6 min-[860px]:grid-cols-[220px_1fr] min-[860px]:gap-6"
              >
                <span className="pt-1 font-pixel text-[0.8125rem] text-ink-subtle">{job.period}</span>
                <div>
                  <h3 className="text-[1.1875rem] font-bold tracking-[-0.03em] text-ink">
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
          </ul>
        </section>
      ) : null}

      {education.length > 0 ? (
        <section aria-labelledby="education" className="mt-24">
          <SectionHeading label={t.education.label} title={t.education.title} id="education" />
          <ul className="mt-6 grid max-w-[40rem] list-disc gap-2 pl-5 text-[0.9375rem] text-ink-muted marker:text-line">
            {education.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ) : null}

      <section aria-labelledby="skills" className="mt-24">
        <SectionHeading label={t.skillsSection.label} title={t.skillsSection.title} id="skills" />
        <SkillUsageList locale={locale} />
      </section>
    </div>
  );
}
