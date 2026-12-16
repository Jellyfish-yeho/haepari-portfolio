import { CaseSummaryList } from "@/components/cases/CaseSummaryList";
import { content } from "@/content";
import { uiText, type Locale } from "@/content/ui-text";
import { SectionLabel } from "./SectionLabel";

export function CaseHighlights({ locale }: { locale: Locale }) {
  return (
    <section aria-labelledby="cases" className="pt-16 pb-[104px]">
      <SectionLabel id="cases">{uiText[locale].cases}</SectionLabel>
      <CaseSummaryList items={content[locale].cases} locale={locale} />
    </section>
  );
}
