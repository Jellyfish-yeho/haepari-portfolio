import type { Metadata } from "next";
import { PrintBackground } from "@/components/print/PrintBackground";
import { PrintCases } from "@/components/print/PrintCases";
import { PrintExperience } from "@/components/print/PrintExperience";
import { PrintIntro } from "@/components/print/PrintIntro";
import { PrintSection } from "@/components/print/PrintSection";
import { PrintSkills } from "@/components/print/PrintSkills";
import { PrintButton } from "@/components/ui/PrintButton";
import { profile } from "@/content/profile";
import { uiText } from "@/content/ui-text";

export const metadata: Metadata = {
  title: { absolute: `${profile.name} ${profile.role} 이력서` },
  description: "소개, 기술, 경력, 기술 사례 요약을 모은 A4 인쇄용 문서",
  robots: { index: false },
};

export default function PrintPage() {
  return (
    <div className="mx-auto max-w-[800px] px-[22px] pt-10 pb-28 print:max-w-none print:p-0">
      <div className="mb-14 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-surface px-5 py-4 shadow-[inset_0_0_0_1px_var(--color-line)] print:hidden">
        <div className="text-[0.9375rem] text-ink-muted">
          <p className="font-semibold text-ink">브라우저 인쇄에서 &lsquo;PDF로 저장&rsquo;을 선택하세요</p>
          <p>설정에서 &lsquo;머리글과 바닥글&rsquo;을 끄면 날짜와 주소가 찍히지 않습니다.</p>
        </div>
        <PrintButton />
      </div>

      <PrintIntro />

      <PrintSection id="print-strengths" title={uiText.ko.ways}>
        <ul className="mt-4 grid gap-4 print:mt-3 print:gap-3">
          {profile.strengths.map((s) => (
            <li key={s.title} className="break-inside-avoid">
              <h3 className="text-[1.0625rem] font-bold tracking-[-0.02em] text-ink">{s.title}</h3>
              <p className="mt-1 text-[0.9375rem] text-ink-muted">{s.description}</p>
            </li>
          ))}
        </ul>
      </PrintSection>

      <PrintSkills />
      <PrintExperience />
      <PrintCases />
      <PrintBackground />
    </div>
  );
}
