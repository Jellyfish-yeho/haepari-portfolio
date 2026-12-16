"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { uiText, type Locale } from "@/content/ui-text";
import { langPairPath } from "./lang-path";

export function LangSwitch({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const { text, label, lang } = uiText[locale].langSwitch;
  return (
    <Link
      href={langPairPath(pathname)}
      hrefLang={lang}
      lang={lang}
      aria-label={label}
      className="rounded-full max-[859px]:ml-auto px-2.5 py-1 underline-offset-4 shadow-[inset_0_0_0_1.5px_currentColor] hover:underline"
    >
      {text}
    </Link>
  );
}
