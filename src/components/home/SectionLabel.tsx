type SectionLabelProps = { id?: string; children: string };

export function SectionLabel({ id, children }: SectionLabelProps) {
  return (
    <h2 id={id} className="scroll-mt-24 font-pixel text-[0.8125rem] leading-normal font-normal text-accent">
      {children}
    </h2>
  );
}
