import { test } from "node:test";
import assert from "node:assert/strict";
import { langPairPath } from "../src/components/layout/lang-path.ts";

test("한국어 페이지는 영문 짝으로 간다", () => {
  assert.equal(langPairPath("/"), "/en");
  assert.equal(langPairPath("/experience"), "/en/experience");
});

test("영문이 없는 페이지는 영문 Home으로 간다", () => {
  assert.equal(langPairPath("/cases"), "/en");
  assert.equal(langPairPath("/cases/token-refresh"), "/en");
  assert.equal(langPairPath("/print"), "/en");
});

test("영문 페이지는 한국어 짝으로 간다", () => {
  assert.equal(langPairPath("/en"), "/");
  assert.equal(langPairPath("/en/experience"), "/experience");
  assert.equal(langPairPath("/en/"), "/");
  assert.equal(langPairPath("/en/unknown"), "/");
});

test("끝의 빗금은 무시한다", () => {
  assert.equal(langPairPath("/experience/"), "/en/experience");
});
