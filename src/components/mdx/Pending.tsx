export function Pending({ prompt }: { prompt: string }) {
  return (
    <div role="note" className="rounded-xl border border-dashed border-ink-subtle bg-surface px-5 py-4">
      <p className="font-pixel text-xs text-ink-subtle">논의 필요</p>
      <p className="mt-1.5 text-[0.9375rem] text-ink-muted">{prompt}</p>
    </div>
  );
}
