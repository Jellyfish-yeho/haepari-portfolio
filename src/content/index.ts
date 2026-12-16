import type { CaseMeta, Experience, Profile, ProjectId, Skill } from "@/types/content";
import { cases } from "./cases";
import { casesEn } from "./cases.en";
import { experience } from "./experience";
import { experienceEn } from "./experience.en";
import { profile } from "./profile";
import { profileEn } from "./profile.en";
import { skills } from "./skills";
import { skillsEn } from "./skills.en";
import type { Locale } from "./ui-text";

type LocaleContent = {
  profile: Profile;
  experience: Experience;
  skills: Skill[];
  cases: CaseMeta[];
};

export const content: Record<Locale, LocaleContent> = {
  ko: { profile, experience, skills, cases },
  en: {
    profile: profileEn,
    experience: experienceEn,
    skills: skillsEn,
    cases: cases.map((c) => {
      const en = casesEn.find((e) => e.slug === c.slug);
      return en ? { ...c, title: en.title, summary: en.summary } : c;
    }),
  },
};

export function projectTitle(id: ProjectId, locale: Locale): string {
  const project = content[locale].experience.projects.find((p) => p.id === id);
  if (!project) throw new Error(`경력에 없는 프로젝트입니다: ${id} (${locale})`);
  return project.title;
}

export function homePath(locale: Locale): string {
  return locale === "en" ? "/en" : "/";
}

export function experiencePath(locale: Locale): string {
  return locale === "en" ? "/en/experience" : "/experience";
}
