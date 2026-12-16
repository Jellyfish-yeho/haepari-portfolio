"use client";

import { useEffect, useRef, useState } from "react";
import { runSea, type Sea } from "./sea-engine";

type SeaCanvasProps = { label: string; pauseLabel: string; playLabel: string };

export function SeaCanvas({ label, pauseLabel, playLabel }: SeaCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const seaRef = useRef<Sea | null>(null);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!canvasRef.current) return;
    const sea = runSea(canvasRef.current);
    sea?.setPaused(pausedRef.current);
    seaRef.current = sea;
    return () => sea?.stop();
  }, []);

  const togglePaused = () => {
    const next = !paused;
    pausedRef.current = next;
    seaRef.current?.setPaused(next);
    setPaused(next);
  };

  return (
    <>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={label}
        className={`absolute inset-0 block h-full w-full print:hidden ${paused ? "" : "cursor-crosshair"}`}
      />
      <button
        type="button"
        onClick={togglePaused}
        aria-label={paused ? playLabel : pauseLabel}
        className="absolute right-[22px] bottom-11 z-[3] flex size-10 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.5)] transition-colors hover:bg-white/25 motion-reduce:hidden min-[860px]:right-10 min-[860px]:bottom-[76px] print:hidden"
      >
        <svg viewBox="0 0 12 12" width="12" height="12" fill="currentColor" aria-hidden="true">
          {paused ? <path d="M3 1v10l8-5z" /> : <path d="M2 1h3v10H2zM7 1h3v10H7z" />}
        </svg>
      </button>
    </>
  );
}
