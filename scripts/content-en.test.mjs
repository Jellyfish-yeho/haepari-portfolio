import { test } from "node:test";
import assert from "node:assert/strict";
import { cases } from "../src/content/cases.ts";
import { casesEn } from "../src/content/cases.en.ts";
import { experience } from "../src/content/experience.ts";
import { experienceEn } from "../src/content/experience.en.ts";
import { skills } from "../src/content/skills.ts";
import { skillsEn } from "../src/content/skills.en.ts";
import { profileEn } from "../src/content/profile.en.ts";
import { uiText } from "../src/content/ui-text.ts";

const HANGUL = /[가-힣]/;

function strings(value, path = "") {
  if (typeof value === "string") return [{ path, value }];
  if (Array.isArray(value)) return value.flatMap((v, i) => strings(v, `${path}[${i}]`));
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([k, v]) => strings(v, path ? `${path}.${k}` : k));
  }
  return [];
}

test("영문 사례는 한국어 사례와 slug가 같다", () => {
  assert.deepEqual(casesEn.map((c) => c.slug), cases.map((c) => c.slug));
});

test("영문 프로젝트 id 순서가 한국어와 같다", () => {
  assert.deepEqual(experienceEn.projects.map((p) => p.id), experience.projects.map((p) => p.id));
});

test("영문 기술 이름 순서가 한국어와 같다", () => {
  assert.deepEqual(skillsEn.map((s) => s.name), skills.map((s) => s.name));
});

test("영문 데이터에 한글이 없다 (이름, 한국어 전환 링크 제외)", () => {
  const rest = { ...profileEn, name: "" };
  const found = [
    ...strings(rest, "profileEn"),
    ...strings(experienceEn, "experienceEn"),
    ...strings(skillsEn, "skillsEn"),
    ...strings(casesEn, "casesEn"),
    ...strings({ ...uiText.en, langSwitch: { ...uiText.en.langSwitch, text: "", label: "" } }, "uiText.en"),
  ].filter((s) => HANGUL.test(s.value));
  assert.deepEqual(found, []);
});

test("고정 문구는 두 언어의 키가 같다", () => {
  assert.deepEqual(Object.keys(uiText.en).sort(), Object.keys(uiText.ko).sort());
});
