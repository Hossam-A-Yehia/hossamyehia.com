"use client";

import { useRef, type ReactNode } from "react";

/** Tracks the pointer and exposes it as --mx / --my so CSS can paint a soft spotlight. */
export function Spotlight({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  }

  return (
    <div ref={ref} onPointerMove={onMove} className={`relative ${className}`}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(560px circle at var(--mx, 50%) var(--my, 18%), color-mix(in oklab, var(--color-accent) 14%, transparent), transparent 60%)",
        }}
      />
      {children}
    </div>
  );
}
