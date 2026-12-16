import { test } from "node:test";
import assert from "node:assert/strict";
import { seaAt, pickClickOutcome } from "../src/components/sea/sea-logic.ts";

test("클릭 결과 경계값", () => {
  assert.equal(pickClickOutcome(0), "splash");
  assert.equal(pickClickOutcome(0.5999), "splash");
  assert.equal(pickClickOutcome(0.6), "fish");
  assert.equal(pickClickOutcome(0.7999), "fish");
  assert.equal(pickClickOutcome(0.8), "come");
  assert.equal(pickClickOutcome(0.9899), "come");
  assert.equal(pickClickOutcome(0.99), "baby");
});

test("시간대: 정오는 낮, 자정과 23시는 밤", () => {
  assert.equal(seaAt(12).night, 0);
  assert.equal(seaAt(12).warm, 0);
  assert.equal(seaAt(0).night, 1);
  assert.equal(seaAt(23).night, 1);
});

test("시간대: 새벽과 저녁은 따뜻한 색감, 키 사이는 보간", () => {
  assert.ok(seaAt(6.5).warm > 0.5);
  assert.ok(seaAt(18.5).warm > 0.5);
  const mid = seaAt(7.75).vb;
  assert.ok(mid > seaAt(6.5).vb && mid < seaAt(9).vb);
});

test("24시와 그 근처도 오류 없이 값을 돌려준다", () => {
  assert.equal(seaAt(24).night, 1);
  assert.equal(seaAt(23.99).c.length, 4);
});
