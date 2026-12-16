import type { MDXComponents } from "mdx/types";
import { BeforeAfter } from "@/components/mdx/BeforeAfter";
import { Callout } from "@/components/mdx/Callout";
import { CaseSection } from "@/components/mdx/CaseSection";
import { CodeBlock } from "@/components/mdx/CodeBlock";
import { DecisionTable } from "@/components/mdx/DecisionTable";
import { Figure } from "@/components/mdx/Figure";
import { Pending } from "@/components/mdx/Pending";
import { MdxTable } from "@/components/mdx/TableWrap";

const components: MDXComponents = {
  CaseSection,
  Pending,
  Figure,
  BeforeAfter,
  DecisionTable,
  Callout,
  pre: CodeBlock,
  table: MdxTable,
  p: (props) => <p {...props} className="max-w-[42rem] text-[1rem] text-ink-muted print:max-w-none" />,
  ul: (props) => <ul {...props} className="grid max-w-[42rem] list-disc gap-1.5 pl-5 text-[1rem] text-ink-muted marker:text-line print:max-w-none print:gap-1 print:marker:text-ink-subtle" />,
  ol: (props) => <ol {...props} className="grid max-w-[42rem] list-decimal gap-1.5 pl-5 text-[1rem] text-ink-muted marker:text-ink-subtle print:max-w-none print:gap-1" />,
  h3: (props) => <h3 {...props} className="mt-2 text-[1.1875rem] font-bold tracking-[-0.03em] text-ink" />,
  strong: (props) => <strong {...props} className="font-semibold text-ink" />,
  a: (props) => <a {...props} className="border-b-[1.5px] border-line text-ink hover:border-accent" />,
  code: (props) => <code {...props} translate="no" className="rounded bg-surface px-1.5 py-0.5 font-mono text-[0.88em] text-ink shadow-[inset_0_0_0_1px_var(--color-line)]" />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
