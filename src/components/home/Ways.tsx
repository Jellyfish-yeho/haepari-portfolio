import { content } from "@/content";
import { uiText, type Locale } from "@/content/ui-text";
import { SectionLabel } from "./SectionLabel";

export function Ways({ locale }: { locale: Locale }) {
  return (
    <section aria-labelledby="ways" className="pb-[104px]">
      <SectionLabel id="ways">{uiText[locale].ways}</SectionLabel>
      <ul className="mt-10 grid gap-8 min-[860px]:grid-cols-3 min-[860px]:gap-10">
        {content[locale].profile.strengths.map((s) => (
          <li key={s.title}>
            <h3 className="text-[1.1875rem] font-bold tracking-[-0.03em] text-ink">{s.title}</h3>
            <p className="mt-2 text-[0.9375rem] text-ink-muted">{s.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
