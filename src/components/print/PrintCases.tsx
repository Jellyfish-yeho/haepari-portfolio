import { projectTitle } from "@/content";
import { cases } from "@/content/cases";
import { profile } from "@/content/profile";
import { uiText } from "@/content/ui-text";
import { PrintEntry } from "./PrintEntry";
import { PrintSection } from "./PrintSection";

export function PrintCases() {
  return (
    <PrintSection id="print-cases" title={uiText.ko.cases}>
      <ul>
        {cases.map((c) => {
          const url = `${profile.siteUrl}/cases#${c.slug}`;
          return (
            <PrintEntry key={c.slug} title={c.title} note={projectTitle(c.project, "ko")}>
              <p className="mt-1 text-[0.9375rem] text-ink-muted">{c.summary}</p>
              <p className="mt-1 text-[0.875rem]">
                <a href={url} className="text-accent hover:underline print:after:content-none">
                  {url}
                </a>
              </p>
            </PrintEntry>
          );
        })}
      </ul>
    </PrintSection>
  );
}
