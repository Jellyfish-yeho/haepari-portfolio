import type { ComponentType } from "react";
import type { CaseSlug } from "@/types/content";

export async function loadCaseBody(slug: CaseSlug): Promise<ComponentType> {
  const mod = await import(`./${slug}.mdx`);
  return mod.default;
}
