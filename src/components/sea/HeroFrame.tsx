"use client";

import { useEffect, useRef, useState, type FocusEvent, type ReactNode } from "react";

export function HeroFrame({ label, children }: { label: string; children: ReactNode }) {
  const frameRef = useRef<HTMLElement>(null);
  const leftWindowRef = useRef(false);
  const [tall, setTall] = useState(false);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const observer = new ResizeObserver(() => {
      const screenHeight = parseFloat(getComputedStyle(frame).minHeight);
      setTall(frame.offsetHeight > screenHeight + 1);
    });
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  const rememberWindowLeave = (e: FocusEvent<HTMLElement>) => {
    leftWindowRef.current = document.activeElement === e.target;
  };

  const revealFocus = (e: FocusEvent<HTMLElement>) => {
    if (leftWindowRef.current) {
      leftWindowRef.current = false;
      return;
    }
    const pinned = getComputedStyle(e.currentTarget).position === "sticky";
    if (pinned && e.target.matches(":focus-visible")) window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <header
      ref={frameRef}
      aria-label={label}
      data-surface="dark"
      onFocus={revealFocus}
      onBlur={rememberWindowLeave}
      className={`relative flex min-h-[max(100vh,620px)] flex-col overflow-hidden bg-[#0a3f66] text-[#eaf4ff] print:static print:block print:min-h-0 print:bg-white print:text-ink ${
        tall ? "" : "[@media_screen_and_(min-height:620px)]:sticky [@media_screen_and_(min-height:620px)]:top-0"
      }`}
    >
      {children}
    </header>
  );
}
