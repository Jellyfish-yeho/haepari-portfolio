import type { Metadata } from "next";
import { CaseHeader } from "@/components/cases/CaseHeader";
import { cases } from "@/content/cases";
import { loadCaseBody } from "@/content/cases/load";

export const metadata: Metadata = {
  title: "기술 사례",
  description: "실무에서 부딪힌 문제를 어떻게 분석하고 해결했는지 정리한 기술 사례",
  alternates: { canonical: "/cases" },
};

export default async function CasesPage() {
  const items = await Promise.all(cases.map(async (meta) => ({ meta, Body: await loadCaseBody(meta.slug) })));
  return (
    <div className="mx-auto max-w-[1160px] px-[22px] pt-20 pb-28 min-[860px]:px-10 print:p-0">
      <p className="font-pixel text-[0.8125rem] text-accent">기술 사례</p>
      <h1 className="mt-3 text-[clamp(1.875rem,4vw,3rem)] leading-[1.25] font-[780] tracking-[-0.045em] text-ink">
        문제를 풀어 간 기록
      </h1>
      {items.map(({ meta, Body }) => (
        <article key={meta.slug} id={meta.slug} className="scroll-mt-10 pt-14 min-[860px]:pt-20 print:pt-8">
          <CaseHeader meta={meta} />
          <div className="mt-10 print:mt-5">
            <Body />
          </div>
        </article>
      ))}
    </div>
  );
}
