import Link from "next/link";
import type { ReactNode } from "react";
import { content } from "@/content";
import { uiText, type Locale } from "@/content/ui-text";

type FooterProps = {
  tone: "deep" | "paper";
  locale: Locale;
  children?: ReactNode;
};

export function Footer({ tone, locale, children }: FooterProps) {
  const { profile } = content[locale];

  if (tone === "paper") {
    return (
      <footer className="border-t border-line bg-paper print:hidden">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 px-[22px] py-10 text-sm text-ink-muted min-[860px]:px-10">
          <ul className="flex flex-wrap gap-6 font-semibold">
            <li>
              <a href={`mailto:${profile.email}`} className="inline-block py-1 hover:text-ink">
                {profile.email}
              </a>
            </li>
            <li>
              <a href={profile.github} className="inline-block py-1 hover:text-ink">
                GitHub
              </a>
            </li>
          </ul>
          <p className="font-pixel text-xs text-ink-subtle">© {profile.name}</p>
          <p className="w-full text-[0.8125rem] text-ink-subtle">{uiText[locale].analyticsNotice}</p>
        </div>
      </footer>
    );
  }

  return (
    <footer
      id="contact"
      data-surface="dark"
      className="relative z-[5] bg-[linear-gradient(#0a3f66,var(--color-deep)_70%)] pt-[120px] pb-14 text-[#eaf4ff] print:hidden"
    >
      <div className="mx-auto max-w-[1240px] px-[22px] min-[860px]:px-10">
        {children}
        <ul className="mt-[30px] flex flex-wrap gap-3">
          <li>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex h-12 items-center rounded-full bg-white px-5 text-[0.9375rem] font-semibold text-deep transition-transform hover:-translate-y-px"
            >
              {uiText[locale].sendEmail}
            </a>
          </li>
          <li>
            <Link
              href="/print"
              hrefLang="ko"
              className="inline-flex h-12 items-center rounded-full bg-white/10 px-5 text-[0.9375rem] font-semibold text-white shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.5)] transition-transform hover:-translate-y-px"
            >
              {uiText[locale].pdfResume}
            </Link>
          </li>
          <li>
            <a
              href={profile.github}
              className="inline-flex h-12 items-center rounded-full bg-white/10 px-5 text-[0.9375rem] font-semibold text-white shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.5)] transition-transform hover:-translate-y-px"
            >
              GitHub
            </a>
          </li>
        </ul>
        <div className="mt-24 flex justify-between font-pixel text-xs text-[#7fa2c2]">
          <span>© {profile.name}</span>
          <span translate="no">haepari.dev</span>
        </div>
        <p className="mt-4 text-[0.8125rem] text-[#7fa2c2]">{uiText[locale].analyticsNotice}</p>
      </div>
    </footer>
  );
}
