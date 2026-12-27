type SectionHeadingProps = {
  // 제목에 없는 정보만 도트 폰트로 덧붙인다 (예: 재직 기간)
  label?: string;
  title: string;
  // 섹션으로 바로 가는 주소(#id)에 쓰인다
  id: string;
  level?: 2 | 3;
};

export function SectionHeading({ label, title, id, level = 2 }: SectionHeadingProps) {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <div>
      {label ? <p className="mb-3 font-pixel text-[0.8125rem] text-accent">{label}</p> : null}
      <Heading
        id={id}
        className="scroll-mt-24 text-[clamp(1.625rem,3vw,2.375rem)] leading-[1.35] font-bold tracking-[-0.04em] text-ink"
      >
        {title}
      </Heading>
    </div>
  );
}
