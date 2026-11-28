"use client";

import { useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";

type Labels = {
  chat: { title: string; message: string; confirm: string; edit: string; editReply: string; confirmed: string; edited: string };
  order: { id: string; meta: string; total: string; amount: string; new: string; confirmed: string };
  toggle: { label: string; sub: string };
  chart: { label: string; value: string; days: string[] };
  search: string;
};

/**
 * The hero backdrop plus the small working UI cards around the headline.
 * Pointer position drives a spotlight and a depth-based parallax (--px / --py).
 * Cards are decorative-but-real: the chat replies, the order status follows it, the switch toggles.
 */
export function HeroStage({ labels, children }: { labels: Labels; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [reply, setReply] = useState<null | "ok" | "edit">(null);
  const [auto, setAuto] = useState(false);

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    if (reduce) return;
    el.style.setProperty("--px", `${(x - 0.5) * -24}px`);
    el.style.setProperty("--py", `${(y - 0.5) * -18}px`);
  }
  function onLeave() {
    ref.current?.style.removeProperty("--px");
    ref.current?.style.removeProperty("--py");
  }

  const card =
    "absolute z-[5] rounded-2xl border border-line-strong bg-bg-raised shadow-[0_24px_60px_-20px_#000] transition-transform duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] [transform:translate(calc(var(--px,0px)*var(--d)),calc(var(--py,0px)*var(--d)))_rotate(var(--r,0deg))]";

  const chat = (
    <div className="overflow-hidden rounded-2xl">
      <div className="flex items-center gap-2 bg-[color-mix(in_oklab,var(--color-accent)_28%,var(--color-bg-raised))] px-3 py-2.5 text-[12.5px] font-semibold text-ink">
        <span aria-hidden className="size-[22px] rounded-full bg-ink/25" />
        {labels.chat.title}
      </div>
      <div className="flex flex-col gap-2 bg-bg-raised p-3 text-[12px] leading-snug">
        <p className="max-w-[86%] rounded-[10px] rounded-es-[2px] bg-line-strong px-2.5 py-2 text-ink-soft">{labels.chat.message}</p>
        {reply === null ? (
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setReply("ok")}
              className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 text-[11.5px] font-semibold text-accent-soft transition-colors hover:bg-accent/20"
            >
              ✓ {labels.chat.confirm}
            </button>
            <button
              type="button"
              onClick={() => setReply("edit")}
              className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 text-[11.5px] font-semibold text-accent-soft transition-colors hover:bg-accent/20"
            >
              {labels.chat.edit}
            </button>
          </div>
        ) : (
          <>
            <p className="max-w-[86%] self-end rounded-[10px] rounded-ee-[2px] bg-[color-mix(in_oklab,var(--color-accent)_28%,var(--color-bg-raised))] px-2.5 py-2 text-ink">
              {reply === "ok" ? `✓ ${labels.chat.confirm}` : labels.chat.editReply}
            </p>
            <p className="max-w-[86%] rounded-[10px] rounded-es-[2px] bg-line-strong px-2.5 py-2 text-ink-soft" aria-live="polite">
              {reply === "ok" ? labels.chat.confirmed : labels.chat.edited}
            </p>
          </>
        )}
      </div>
    </div>
  );

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative pt-[calc(env(safe-area-inset-top,0px)+132px)] pb-20 xl:h-[min(880px,100svh)] xl:min-h-[780px] xl:pt-[calc(env(safe-area-inset-top,0px)+170px)]"
    >
      {/* backdrop: glow, grid, pointer spotlight */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute start-1/2 -top-40 h-[380px] w-[min(900px,100%)] -translate-x-1/2 bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-accent)_24%,transparent),transparent)] blur-2xl rtl:translate-x-1/2" />
        <div className="bg-grid absolute inset-0 opacity-75 [mask-image:radial-gradient(ellipse_65%_60%_at_50%_45%,#000_30%,transparent_75%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(520px_circle_at_var(--mx,50%)_var(--my,30%),color-mix(in_oklab,var(--color-accent)_11%,transparent),transparent_60%)]" />
      </div>

      {children}

      {/* floating cards, desktop */}
      <div className="pointer-events-none absolute inset-0 mx-auto hidden max-w-[1280px] xl:block">
        <div className={`${card} pointer-events-auto start-[3%] top-[150px] w-[270px] [--d:1.2] [--r:-4deg]`}>{chat}</div>

        <div className={`${card} end-[4%] top-[142px] w-[250px] p-3.5 [--d:1.6] [--r:3deg]`} aria-hidden>
          <div className="flex items-center justify-between text-[13px] font-semibold">
            <span>{labels.order.id}</span>
            <span
              className={`rounded-full px-2 py-0.5 font-mono text-[10.5px] font-semibold transition-colors ${
                reply === "ok" ? "bg-accent/20 text-accent-soft" : "bg-ink/10 text-ink-soft"
              }`}
            >
              {reply === "ok" ? labels.order.confirmed : labels.order.new}
            </span>
          </div>
          <p className="mt-2 text-[12px] leading-normal text-mute">{labels.order.meta}</p>
          <div className="mt-3 flex justify-between border-t border-line pt-2.5 text-[12.5px]">
            <span className="text-mute">{labels.order.total}</span>
            <b className="font-semibold">{labels.order.amount}</b>
          </div>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={auto}
          onClick={() => setAuto((v) => !v)}
          className={`${card} pointer-events-auto start-[8%] bottom-[150px] flex items-center gap-3.5 px-4 py-3.5 text-start [--d:2] [--r:2deg]`}
        >
          <span>
            <span className="block text-[13px] font-semibold">{labels.toggle.label}</span>
            <span className="block text-[11.5px] text-mute">{labels.toggle.sub}</span>
          </span>
          <span className={`relative h-[23px] w-10 rounded-full transition-colors ${auto ? "bg-accent" : "bg-line-strong"}`}>
            <span
              className={`absolute top-[3px] start-[3px] size-[17px] rounded-full bg-white transition-transform duration-300 ${
                auto ? "translate-x-[17px] rtl:-translate-x-[17px]" : ""
              }`}
            />
          </span>
        </button>

        <div className={`${card} end-[7%] bottom-[120px] w-[270px] p-3.5 [--d:1.3] [--r:-3deg]`} aria-hidden>
          <div className="flex items-baseline justify-between text-[12.5px] text-mute">
            <span>{labels.chart.label}</span>
            <b className="text-[20px] font-semibold tracking-[-0.03em] text-ink tabular-nums">{labels.chart.value}</b>
          </div>
          <div className="mt-3 flex h-[70px] items-end gap-[7px]">
            {[40, 55, 48, 70, 62, 92, 58].map((h, i) => (
              <span
                key={i}
                className={`flex-1 rounded-t ${i === 5 ? "bg-[linear-gradient(180deg,var(--color-accent),color-mix(in_oklab,var(--color-accent)_30%,transparent))]" : "bg-line-strong"}`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="mt-1.5 flex gap-[7px] font-mono text-[10px] text-faint">
            {labels.chart.days.map((d, i) => (
              <span key={i} className="flex-1 text-center">
                {d}
              </span>
            ))}
          </div>
        </div>

        <div
          className="absolute start-1/2 bottom-[56px] z-[5] flex w-[330px] -translate-x-1/2 items-center rtl:translate-x-1/2 gap-2.5 rounded-xl border border-line-strong bg-bg-raised px-3.5 py-2.5 text-[13px] text-mute shadow-[0_20px_50px_-20px_#000]"
          aria-hidden
        >
          <span>⌕</span>
          {labels.search}
          <kbd className="ms-auto rounded-[5px] border border-line-strong px-1.5 py-0.5 font-mono text-[11px] text-ink-soft">⌘K</kbd>
        </div>
      </div>

      {/* mobile: just the chat card, under the text */}
      <div className="relative z-[5] mx-auto mt-12 w-[min(300px,calc(100%-40px))] rotate-[-2deg] rounded-2xl border border-line-strong bg-bg-raised shadow-[0_24px_60px_-20px_#000] xl:hidden">
        {chat}
      </div>
    </div>
  );
}
