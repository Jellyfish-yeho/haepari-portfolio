import { uiText, type Locale } from "@/content/ui-text";

export function SkipLink({ locale }: { locale: Locale }) {
  return (
    <a
      href="#main"
      className="fixed top-3 left-3 z-50 -translate-y-24 rounded-full bg-surface px-4 py-2 text-sm font-semibold text-ink shadow-lg print:hidden focus-visible:translate-y-0"
    >
      {uiText[locale].skipLink}
    </a>
  );
}
