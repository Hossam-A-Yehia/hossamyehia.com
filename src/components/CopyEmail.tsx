"use client";

import { useState } from "react";

export function CopyEmail({ email, copy, copied }: { email: string; copy: string; copied: string }) {
  const [done, setDone] = useState(false);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setDone(true);
      setTimeout(() => setDone(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={`mailto:${email}`}
        dir="ltr"
        className="text-[clamp(20px,3.2vw,30px)] font-semibold tracking-[-0.02em] underline decoration-line-strong decoration-2 underline-offset-[6px] transition-colors hover:decoration-accent"
      >
        {email}
      </a>
      <button
        type="button"
        onClick={onCopy}
        aria-live="polite"
        className="rounded-full border border-line-strong px-3.5 py-1.5 text-[13px] text-ink-soft transition-colors hover:border-faint hover:text-ink"
      >
        {done ? `✓ ${copied}` : copy}
      </button>
    </div>
  );
}
