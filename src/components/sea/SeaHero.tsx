import Link from "next/link";
import { Fragment } from "react";
import { Header } from "@/components/layout/Header";
import { content } from "@/content";
import { uiText, type Locale } from "@/content/ui-text";
import { HeroFrame } from "./HeroFrame";
import { SeaCanvas } from "./SeaCanvas";

export function SeaHero({ locale }: { locale: Locale }) {
  const { profile } = content[locale];
  const t = uiText[locale];
  const byline = locale === "en" ? `${profile.name}, ${profile.role}` : `${profile.role} ${profile.name}`;
  return (
    <HeroFrame label={t.heroLabel}>
      <Header tone="sea" locale={locale} />
      <div className="pointer-events-none relative z-[3] mx-[22px] mt-auto mb-24 max-w-[660px] pt-4 min-[860px]:mx-10 min-[860px]:mb-[72px] print:static print:m-0 print:max-w-none print:p-0">
        <p className="font-pixel text-[0.8125rem] text-glow print:text-accent">{byline}</p>
        <h1 className="mt-3.5 text-wrap text-[clamp(2.125rem,4.6vw,3.625rem)] leading-[1.2] font-[780] tracking-[-0.045em] text-white [text-shadow:0_2px_24px_rgba(0,20,40,0.35)] print:text-ink print:[text-shadow:none]">
          {profile.headline.map((line, i) => (
            <span key={line} className="block">
              {line}
              {i < profile.headline.length - 1 ? " " : null}
            </span>
          ))}
        </h1>
        <p className="mt-[18px] max-w-[30rem] text-[1.03125rem] text-[#bfd6ea] print:text-ink-muted">
          {profile.tagline.map((part, i) => (
            <Fragment key={part}>
              {i > 0 ? " " : null}
              <span className="inline-block">{part}</span>
            </Fragment>
          ))}
        </p>
        <div className="mt-[26px] flex flex-wrap gap-3 print:hidden">
          <a
            href="#cases"
            className="pointer-events-auto inline-flex h-12 items-center rounded-full bg-white px-5 text-[0.9375rem] font-semibold text-deep transition-transform hover:-translate-y-px"
          >
            {t.ctaCases}
          </a>
          <Link
            href="/print"
            hrefLang="ko"
            className="pointer-events-auto inline-flex h-12 items-center rounded-full bg-white/10 px-5 text-[0.9375rem] font-semibold text-white shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.5)] transition-transform hover:-translate-y-px"
          >
            {t.ctaPdf}
          </Link>
        </div>
      </div>
      <SeaCanvas label={t.seaLabel} pauseLabel={t.seaPause} playLabel={t.seaPlay} />
    </HeroFrame>
  );
}
