import { skills } from "@/content/skills";
import { uiText } from "@/content/ui-text";
import type { Skill } from "@/types/content";
import { PrintSection } from "./PrintSection";

const GROUPS: Skill["group"][] = ["core", "tools"];

export function PrintSkills() {
  const t = uiText.ko;
  const groups = GROUPS.filter((group) => skills.some((s) => s.group === group));
  return (
    <PrintSection id="print-skills" title={t.skills}>
      <dl className="mt-3 grid grid-cols-[7rem_1fr] gap-x-3 gap-y-1 text-[0.9375rem]">
        {groups.map((group) => (
          <div key={group} className="contents">
            <dt className="font-semibold text-ink-subtle">{t.skillGroups[group]}</dt>
            <dd className="text-ink-muted">
              {skills
                .filter((s) => s.group === group)
                .map((s) => s.name)
                .join(", ")}
            </dd>
          </div>
        ))}
      </dl>
    </PrintSection>
  );
}
