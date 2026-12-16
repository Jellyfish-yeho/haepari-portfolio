import { content, projectTitle } from "@/content";
import { uiText, type Locale } from "@/content/ui-text";
import type { Skill } from "@/types/content";

const GROUPS: Skill["group"][] = ["core", "tools"];

export function SkillUsageList({ locale }: { locale: Locale }) {
  const labels = uiText[locale].skillGroups;
  const { skills } = content[locale];
  const groups = GROUPS.filter((group) => skills.some((s) => s.group === group));
  return (
    <div className="mt-10 grid gap-12">
      {groups.map((group) => (
        <section key={group} aria-labelledby={`skills-${group}`}>
          <h3 id={`skills-${group}`} className="font-pixel text-[0.8125rem] font-normal text-ink-subtle">
            {labels[group]}
          </h3>
          <dl className="mt-4 border-t border-ink">
            {skills
              .filter((s) => s.group === group)
              .map((s) => (
                <div
                  key={s.name}
                  className="grid gap-2 border-b border-line py-5 min-[860px]:grid-cols-[220px_1fr] min-[860px]:gap-6"
                >
                  <dt className="text-[1.0625rem] font-bold tracking-[-0.02em] text-ink">{s.name}</dt>
                  <dd className="min-w-0">
                    <ul className="grid gap-1.5 text-[0.9375rem] text-ink-muted">
                      {s.usages.map((u) => (
                        <li key={u.project + u.usage}>
                          <span className="font-semibold text-ink">{projectTitle(u.project, locale)}</span>
                          <span className="mx-2 text-line" aria-hidden="true">
                            /
                          </span>
                          {u.usage}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
