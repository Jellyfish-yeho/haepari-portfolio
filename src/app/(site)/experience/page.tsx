import type { Metadata } from "next";
import { ExperienceView } from "@/components/experience/ExperienceView";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "경력",
  description: `${experience.company.name} 프론트엔드 개발 ${profile.years}년(${experience.company.period}) 동안 맡은 프로젝트와 기술별 활용 경험`,
  alternates: { canonical: "/experience", languages: { ko: "/experience", en: "/en/experience" } },
};

export default function ExperiencePage() {
  return <ExperienceView locale="ko" />;
}
