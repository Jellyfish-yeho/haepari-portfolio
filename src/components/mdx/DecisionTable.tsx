import { TableWrap } from "./TableWrap";

type Option = { name: string; pros: string; cons: string; chosen?: boolean };

export function DecisionTable({ options }: { options: Option[] }) {
  return (
    <TableWrap>
      <table className="w-full min-w-[560px] wrap-break-word print:min-w-0 print:wrap-anywhere border-collapse text-left text-[0.9375rem]">
        <thead>
          <tr className="border-b border-ink text-ink-subtle">
            <th scope="col" className="py-2 pr-4 font-semibold">방식</th>
            <th scope="col" className="py-2 pr-4 font-semibold">장점</th>
            <th scope="col" className="py-2 font-semibold">단점</th>
          </tr>
        </thead>
        <tbody>
          {options.map((o) => (
            <tr key={o.name} className="border-b border-line align-top">
              <th scope="row" className="py-3 pr-4 font-semibold text-ink">
                {o.name}
                {o.chosen ? <span className="ml-2 font-pixel text-xs font-normal text-accent">선택</span> : null}
              </th>
              <td className="py-3 pr-4 text-ink-muted">{o.pros}</td>
              <td className="py-3 text-ink-muted">{o.cons}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </TableWrap>
  );
}
