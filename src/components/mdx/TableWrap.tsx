import type { ComponentProps, ReactNode } from "react";

export function TableWrap({ children }: { children: ReactNode }) {
  return (
    <div tabIndex={0} role="region" aria-label="표" className="overflow-x-auto print:overflow-visible">
      {children}
    </div>
  );
}

export function MdxTable(props: ComponentProps<"table">) {
  return (
    <TableWrap>
      <table {...props} className="w-full min-w-[480px] wrap-break-word print:min-w-0 print:wrap-anywhere border-collapse text-left text-[0.9375rem] [&_td]:border-b [&_td]:border-line [&_td]:py-2.5 [&_td]:pr-4 [&_td]:text-ink-muted [&_th]:border-b [&_th]:border-ink [&_th]:py-2 [&_th]:pr-4 [&_th]:font-semibold [&_th]:text-ink-subtle print:[&_td]:py-1.5 print:[&_th]:py-1.5" />
    </TableWrap>
  );
}
