export function PrintList({ items }: { items: string[] }) {
  return (
    <ul className="mt-2 grid list-disc gap-1 pl-5 text-[0.9375rem] text-ink-muted marker:text-ink-subtle">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
