import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SkipLink } from "@/components/layout/SkipLink";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <SkipLink locale="ko" />
      <Header tone="paper" locale="ko" />
      <main id="main" className="mx-auto w-full max-w-[1160px] flex-1 px-[22px] pt-24 pb-28 min-[860px]:px-10">
        <p className="font-pixel text-[0.8125rem] text-accent">404</p>
        <h1 className="mt-3 text-[clamp(1.875rem,4vw,2.75rem)] leading-[1.25] font-[780] tracking-[-0.045em] text-ink">
          찾는 페이지가 없습니다
        </h1>
        <p className="mt-4 text-ink-muted">주소가 바뀌었거나 없는 페이지입니다.</p>
        <p className="mt-8 text-[0.9375rem] font-semibold">
          <Link href="/" className="border-b-[1.5px] border-line text-ink hover:border-accent">
            처음으로 가기
          </Link>
          <span className="mx-3 text-line" aria-hidden="true">/</span>
          <Link href="/en" hrefLang="en" lang="en" className="border-b-[1.5px] border-line text-ink hover:border-accent">
            English home
          </Link>
        </p>
      </main>
      <Footer tone="paper" locale="ko" />
    </div>
  );
}
