import Link from "next/link";
import { content } from "@/content";
import { uiText, type Locale } from "@/content/ui-text";
import { SectionLabel } from "./SectionLabel";

const SENTENCE_END: Record<Locale, RegExp> = {
  ko: /(?<=다\.)\s+/,
  en: /(?<=\.)\s+(?=[A-Z])/,
};

export function Statement({ locale }: { locale: Locale }) {
  const { profile } = content[locale];
  const t = uiText[locale];
  const [lead, ...rest] = profile.summary.split(SENTENCE_END[locale]);
  return (
    <section aria-labelledby="intro" className="pt-28 pb-10">
      <SectionLabel id="intro">{t.intro}</SectionLabel>
      <p className="mt-[22px] max-w-[26em] text-[clamp(1.375rem,2.6vw,2.125rem)] leading-[1.5] font-semibold tracking-[-0.035em] text-ink">
        {lead} <span className="text-ink-subtle">{rest.join(" ")}</span>
      </p>
      <ul className="mt-[30px] flex flex-wrap gap-x-[22px] gap-y-2 text-[0.9375rem] font-semibold text-ink-muted">
        <li>
          <a href={profile.github} className="border-b-[1.5px] border-line hover:border-accent hover:text-ink">
            GitHub
          </a>
        </li>
        <li>
          <a href={`mailto:${profile.email}`} className="border-b-[1.5px] border-line hover:border-accent hover:text-ink">
            {t.email}
          </a>
        </li>
        <li>
          <Link href="/print" hrefLang="ko" className="border-b-[1.5px] border-line hover:border-accent hover:text-ink">
            {t.pdfResume}
          </Link>
        </li>
      </ul>
    </section>
  );
}
