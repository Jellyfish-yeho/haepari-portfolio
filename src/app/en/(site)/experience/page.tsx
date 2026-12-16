import type { Metadata } from "next";
import { ExperienceView } from "@/components/experience/ExperienceView";
import { experienceEn } from "@/content/experience.en";
import { profileEn } from "@/content/profile.en";

export const metadata: Metadata = {
  title: { absolute: "Experience | Haeri Choi" },
  description: `Projects and skills from ${profileEn.years} years (${experienceEn.company.period}) as a frontend developer at ${experienceEn.company.name}`,
  alternates: { canonical: "/en/experience", languages: { ko: "/experience", en: "/en/experience" } },
};

export default function EnExperiencePage() {
  return <ExperienceView locale="en" />;
}
