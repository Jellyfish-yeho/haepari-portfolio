import { content } from "@/content";
import { uiText, type Locale } from "@/content/ui-text";

export function SkillSummary({ locale }: { locale: Locale }) {
  return (
    <ul aria-label={uiText[locale].skills} className="mt-7 flex flex-wrap gap-2">
      {content[locale].skills.map((s) => (
        <li
          key={s.name}
          className="rounded-full bg-surface px-3 py-1.5 text-[0.8125rem] font-semibold text-ink-muted shadow-[inset_0_0_0_1px_var(--color-line)]"
        >
          {s.name}
        </li>
      ))}
    </ul>
  );
}
