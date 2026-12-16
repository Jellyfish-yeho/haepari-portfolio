import { test } from "node:test";
import assert from "node:assert/strict";
import { findViolations } from "./check-content.mjs";

test("가운뎃점을 줄 번호와 함께 찾는다", () => {
  const v = findViolations([{ path: "a.ts", text: "ok\nReact·Next" }], { release: false });
  assert.deepEqual(v, [{ path: "a.ts", line: 2, rule: "middle-dot" }]);
});

test("개발 모드에서는 Pending을 허용한다", () => {
  const v = findViolations([{ path: "c.mdx", text: '<Pending prompt="x" />' }], { release: false });
  assert.deepEqual(v, []);
});

test("릴리스 모드에서는 Pending을 위반으로 본다", () => {
  const v = findViolations([{ path: "c.mdx", text: 'a\n<Pending prompt="x" />' }], { release: true });
  assert.deepEqual(v, [{ path: "c.mdx", line: 2, rule: "pending" }]);
});
