import { test } from "node:test";
import assert from "node:assert/strict";
import { cases } from "../src/content/cases.ts";
import { experience } from "../src/content/experience.ts";
import { experienceEn } from "../src/content/experience.en.ts";
import { profile } from "../src/content/profile.ts";
import { profileEn } from "../src/content/profile.en.ts";
import { skills } from "../src/content/skills.ts";
import { skillsEn } from "../src/content/skills.en.ts";

const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

const locales = [
  { name: "ko", experience, skills },
  { name: "en", experience: experienceEn, skills: skillsEn },
];

for (const { name, experience: exp, skills: list } of locales) {
  test(`${name}: 사례와 기술이 가리키는 프로젝트가 경력에 있다`, () => {
    const ids = new Set(exp.projects.map((p) => p.id));
    const used = [...cases.map((c) => c.project), ...list.flatMap((s) => s.usages.map((u) => u.project))];
    assert.deepEqual(used.filter((id) => !ids.has(id)), []);
  });

  test(`${name}: 경력이 가리키는 사례가 있다`, () => {
    const slugs = new Set(cases.map((c) => c.slug));
    const used = exp.projects.map((p) => p.highlight?.caseSlug).filter(Boolean);
    assert.deepEqual(used.filter((slug) => !slugs.has(slug)), []);
  });

  test(`${name}: 프로젝트마다 기간이 있거나 공통 기반으로 표시되어 있다`, () => {
    const missing = exp.projects.filter((p) => !p.period && !p.foundation).map((p) => p.id);
    assert.deepEqual(missing, []);
  });
}

test("소개 글의 연차가 years와 같다", () => {
  assert.equal(profileEn.years, profile.years);
  assert.ok(profile.summary.includes(`${profile.years}년차`));
  assert.ok(profileEn.summary.includes(`${NUMBER_WORDS[profile.years]} years`));
});
