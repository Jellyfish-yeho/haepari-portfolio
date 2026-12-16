import { experience } from "@/content/experience";
import { uiText } from "@/content/ui-text";
import { PrintEntry } from "./PrintEntry";
import { PrintList } from "./PrintList";
import { PrintSection } from "./PrintSection";

export function PrintBackground() {
  const t = uiText.ko;
  const { collaboration, otherProjects, previous, education } = experience;
  const others = otherProjects.map((p) => `${p.title}${p.stack ? ` (${p.stack})` : ""}: ${p.description}`);
  return (
    <>
      {collaboration.length > 0 ? (
        <PrintSection id="print-collaboration" title={t.collaboration.label}>
          <PrintList items={collaboration} />
        </PrintSection>
      ) : null}
      {others.length > 0 ? (
        <PrintSection id="print-other-projects" title={t.otherProjects.label}>
          <PrintList items={others} />
        </PrintSection>
      ) : null}
      {previous.length > 0 ? (
        <PrintSection id="print-previous" title={t.previous.label}>
          <ul>
            {previous.map((job) => (
              <PrintEntry key={job.name} title={job.name} note={job.role} period={job.period}>
                <PrintList items={job.items} />
              </PrintEntry>
            ))}
          </ul>
        </PrintSection>
      ) : null}
      {education.length > 0 ? (
        <PrintSection id="print-education" title={t.education.label}>
          <PrintList items={education} />
        </PrintSection>
      ) : null}
    </>
  );
}
