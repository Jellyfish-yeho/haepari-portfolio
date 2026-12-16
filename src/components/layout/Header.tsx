import Link from "next/link";
import { experiencePath, homePath } from "@/content";
import { uiText, type Locale } from "@/content/ui-text";
import { LangSwitch } from "./LangSwitch";

type HeaderProps = {
  tone: "sea" | "paper";
  locale: Locale;
};

export function Header({ tone, locale }: HeaderProps) {
  const sea = tone === "sea";
  const t = uiText[locale];
  const Root = sea ? "div" : "header";
  const nav = [
    { href: locale === "en" ? "/en#cases" : "/cases", label: t.nav.cases },
    { href: experiencePath(locale), label: t.nav.experience },
    { href: "/print", label: t.nav.pdf },
  ];
  return (
    <Root
      data-surface={sea ? "dark" : undefined}
      className={`print:hidden ${sea ? "relative z-10 text-white before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-60 before:bg-linear-to-b before:from-deep/45 before:via-deep/32 before:to-transparent" : "border-b border-line bg-paper text-ink"}`}
    >
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-x-7 gap-y-2 px-[22px] py-5 text-[0.90625rem] font-semibold min-[860px]:px-10 min-[860px]:py-[26px]">
        <Link href={homePath(locale)} translate="no" className="py-1 font-pixel text-sm">
          haepari.dev
        </Link>
        <nav aria-label={t.navLabel} className="max-[859px]:order-last max-[859px]:w-full min-[860px]:ml-auto">
          <ul className="flex flex-wrap items-center gap-x-5 min-[860px]:gap-x-7">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  hrefLang={item.href === "/print" ? "ko" : undefined}
                  className="inline-block py-1 underline-offset-4 hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <LangSwitch locale={locale} />
      </div>
    </Root>
  );
}
