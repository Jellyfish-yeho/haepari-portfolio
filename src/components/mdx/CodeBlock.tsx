import type { ComponentProps } from "react";

export function CodeBlock(props: ComponentProps<"pre">) {
  return (
    <pre
      {...props}
      tabIndex={0}
      role="group"
      translate="no"
      aria-label="코드 예제"
      className="overflow-x-auto rounded-xl bg-deep px-5 py-4 font-mono text-[0.84375rem] leading-relaxed [font-variant-ligatures:none] [overflow-wrap:normal] whitespace-pre text-[#dbe9f6] print:overflow-visible print:border print:border-line print:bg-white print:py-3 print:text-[0.8125rem] print:leading-[1.5] print:whitespace-pre-wrap print:text-ink [&_code]:rounded-none [&_code]:bg-transparent [&_code]:p-0 [&_code]:shadow-none [&_code]:text-inherit"
    />
  );
}
