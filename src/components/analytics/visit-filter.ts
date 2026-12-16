import type { BeforeSendEvent } from "@vercel/analytics/next";

const SKIP_KEY = "va-disable";

export function filterVisit(event: BeforeSendEvent): BeforeSendEvent | null {
  try {
    const choice = new URL(event.url).searchParams.get("stats");
    if (choice === "off") localStorage.setItem(SKIP_KEY, "1");
    if (choice === "on") localStorage.removeItem(SKIP_KEY);
    return localStorage.getItem(SKIP_KEY) ? null : event;
  } catch {
    return event;
  }
}
