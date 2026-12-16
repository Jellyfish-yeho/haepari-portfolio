"use client";

import { Analytics } from "@vercel/analytics/next";
import { filterVisit } from "./visit-filter";

export function VisitAnalytics() {
  return <Analytics beforeSend={filterVisit} />;
}
