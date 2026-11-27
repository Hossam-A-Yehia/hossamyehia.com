import type { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="font-mono text-[12.5px] tracking-[0.14em] text-accent-soft uppercase">
      <span aria-hidden className="me-2 text-accent">/</span>
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  id,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  id?: string;
}) {
  return (
    <div className="flex max-w-2xl flex-col gap-4">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className="text-gradient text-[clamp(30px,4.4vw,48px)] leading-[1.05] font-semibold tracking-[-0.035em]">
        {title}
      </h2>
      {lead ? <p className="text-[17px] leading-relaxed text-mute">{lead}</p> : null}
    </div>
  );
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-line-strong bg-white/[0.03] px-3 py-1 text-[12.5px] text-ink-soft">
      {children}
    </span>
  );
}

export function ArrowOut({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className={`size-3.5 rtl:-scale-x-100 ${className}`} fill="none">
      <path d="M5 11 11 5M6 5h5v5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Download({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className={`size-3.5 ${className}`} fill="none">
      <path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
