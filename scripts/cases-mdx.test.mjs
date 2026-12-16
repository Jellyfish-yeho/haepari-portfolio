import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { CASE_SECTION_IDS } from "../src/types/content.ts";
import { cases } from "../src/content/cases.ts";

test("사례마다 본문 MDX가 있고 정해진 항목이 순서대로 있다", async () => {
  for (const c of cases) {
    const text = await readFile(new URL(`../src/content/cases/${c.slug}.mdx`, import.meta.url), "utf8");
    const ids = [...text.matchAll(/<CaseSection id="([a-z]+)">/g)].map((m) => m[1]);
    assert.deepEqual(ids, [...CASE_SECTION_IDS], c.slug);
  }
});
