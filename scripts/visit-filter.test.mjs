import { test } from "node:test";
import assert from "node:assert/strict";
import { filterVisit } from "../src/components/analytics/visit-filter.ts";

function useStorage(getStorage) {
  Object.defineProperty(globalThis, "localStorage", { configurable: true, get: getStorage });
}

function fakeStorage(initial = {}) {
  const data = new Map(Object.entries(initial));
  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
    removeItem: (key) => data.delete(key),
  };
}

const visit = (path) => ({ type: "pageview", url: `https://haepari.dev${path}` });

test("일반 방문은 그대로 기록한다", () => {
  const storage = fakeStorage();
  useStorage(() => storage);
  const event = visit("/cases");
  assert.equal(filterVisit(event), event);
});

test("stats=off로 열면 그 방문부터 기록하지 않는다", () => {
  const storage = fakeStorage();
  useStorage(() => storage);
  assert.equal(filterVisit(visit("/?stats=off")), null);
  assert.equal(filterVisit(visit("/cases")), null);
});

test("stats=on으로 열면 다시 기록한다", () => {
  const storage = fakeStorage({ "va-disable": "1" });
  useStorage(() => storage);
  const event = visit("/?stats=on");
  assert.equal(filterVisit(event), event);
  assert.equal(filterVisit(visit("/cases"))?.url, "https://haepari.dev/cases");
});

test("저장소가 막힌 브라우저의 방문은 그대로 기록한다", () => {
  useStorage(() => {
    throw new Error("blocked");
  });
  const event = visit("/");
  assert.equal(filterVisit(event), event);
});
