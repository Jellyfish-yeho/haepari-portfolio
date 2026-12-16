"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex h-12 shrink-0 cursor-pointer items-center rounded-full bg-ink px-5 text-[0.9375rem] font-semibold text-white transition-transform hover:-translate-y-px"
    >
      PDF로 저장
    </button>
  );
}
