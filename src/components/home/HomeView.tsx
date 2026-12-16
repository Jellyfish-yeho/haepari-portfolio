import { Fragment } from "react";
import { Footer } from "@/components/layout/Footer";
import { SkipLink } from "@/components/layout/SkipLink";
import { SeaHero } from "@/components/sea/SeaHero";
import { uiText, type Locale } from "@/content/ui-text";
import { CaseHighlights } from "./CaseHighlights";
import { ExperienceSummary } from "./ExperienceSummary";
import { Statement } from "./Statement";
import { Ways } from "./Ways";

export function HomeView({ locale }: { locale: Locale }) {
  const t = uiText[locale];
  return (
    <div lang={locale === "en" ? "en" : undefined}>
      <SkipLink locale={locale} />
      <SeaHero locale={locale} />
      <main
        id="main"
        className="relative z-[5] rounded-t-[28px] bg-paper shadow-[0_-24px_60px_rgba(0,10,25,0.45)] print:bg-white print:shadow-none"
      >
        <div className="mx-auto max-w-[1160px] px-[22px] min-[860px]:px-10">
          <Statement locale={locale} />
          <CaseHighlights locale={locale} />
          <Ways locale={locale} />
          <ExperienceSummary locale={locale} />
        </div>
      </main>
      <Footer tone="deep" locale={locale}>
        <h2 className="text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.3] font-[780] tracking-[-0.04em]">
          {t.contactTitle}
        </h2>
        <p className="mt-4 max-w-[30rem] text-[#bfd6ea]">
          {t.contactBody.split(/(?<=,)\s+/).map((part, i) => (
            <Fragment key={part}>
              {i > 0 ? " " : null}
              <span className="inline-block">{part}</span>
            </Fragment>
          ))}
        </p>
      </Footer>
    </div>
  );
}
