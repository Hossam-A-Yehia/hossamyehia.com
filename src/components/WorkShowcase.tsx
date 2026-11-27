"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { work, type WorkProject } from "@/data/site";
import { ArrowOut, Chip, SectionHeading } from "./ui";

function BrowserFrame({
  domain,
  children,
  footer,
}: {
  domain: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <div className="glow-border shadow-[0_40px_120px_-40px_color-mix(in_oklab,var(--color-accent)_22%,transparent)]">
      <div className="overflow-hidden rounded-[17px] bg-bg-sunken">
        <div className="flex items-center gap-3 border-b border-line px-4 py-3" dir="ltr">
          <div aria-hidden className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
          </div>
          <div className="mx-auto flex min-w-0 items-center gap-2 rounded-md bg-white/[0.04] px-3 py-1 font-mono text-[12px] text-mute">
            <svg aria-hidden viewBox="0 0 12 12" className="size-3 shrink-0" fill="none">
              <rect x="2.5" y="5.5" width="7" height="5" rx="1.2" stroke="currentColor" />
              <path d="M4 5.5V4a2 2 0 1 1 4 0v1.5" stroke="currentColor" />
            </svg>
            <span className="truncate">{domain}</span>
          </div>
          <span aria-hidden className="w-[46px]" />
        </div>
        <div className="relative aspect-[16/10]">{children}</div>
      </div>
      {footer}
    </div>
  );
}

export function WorkShowcase() {
  const t = useTranslations("work");
  const locale = useLocale() as "en" | "ar";
  const [active, setActive] = useState(0);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const els = itemRefs.current.filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const current = work[active];

  return (
    <section id="work" aria-labelledby="work-title" className="container-page pt-32 sm:pt-40">
      <SectionHeading id="work-title" eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />

      <div className="mt-14 grid gap-x-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        {/* Story column */}
        <ol className="flex flex-col">
          {work.map((p, i) => (
            <li
              key={p.key}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              data-index={i}
              className={`flex flex-col justify-center gap-5 border-t border-line py-14 transition-opacity duration-500 lg:min-h-[78vh] lg:py-0 ${
                i === active ? "lg:opacity-100" : "lg:opacity-35"
              }`}
            >
              <ProjectText project={p} />
              <div className="lg:hidden">
                <BrowserFrame domain={p.domain}>
                  <Image
                    src={p.image[locale]}
                    alt={t(`projects.${p.key}.name`)}
                    fill
                    sizes="(max-width: 1024px) 100vw, 0px"
                    className="object-cover object-top"
                  />
                </BrowserFrame>
              </div>
            </li>
          ))}
        </ol>

        {/* Sticky browser, desktop only */}
        <div className="hidden lg:block">
          <div className="sticky top-[max(110px,16vh)] py-14">
            <BrowserFrame domain={current.domain}>
              {work.map((p, i) => (
                <Image
                  key={p.key}
                  src={p.image[locale]}
                  alt={i === active ? t(`projects.${p.key}.name`) : ""}
                  aria-hidden={i !== active}
                  fill
                  priority={i === 0}
                  sizes="(min-width: 1024px) 680px, 0px"
                  className={`object-cover object-top transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    i === active ? "scale-100 opacity-100" : "scale-[1.02] opacity-0"
                  }`}
                />
              ))}
            </BrowserFrame>
            <div className="mt-5 flex items-center justify-between font-mono text-[12.5px] text-faint">
              <span>
                <span className="text-ink-soft">{String(active + 1).padStart(2, "0")}</span> / {String(work.length).padStart(2, "0")}
              </span>
              <div className="flex gap-1.5" aria-hidden>
                {work.map((p, i) => (
                  <span
                    key={p.key}
                    className={`h-1 rounded-full transition-all duration-500 ${i === active ? "w-6 bg-accent" : "w-2 bg-line-strong"}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectText({ project }: { project: WorkProject }) {
  const t = useTranslations("work");
  const k = project.key;
  const points = t.raw(`projects.${k}.points`) as string[];

  return (
    <>
      <p className="font-mono text-[12.5px] text-accent-soft">{t(`projects.${k}.type`)}</p>
      <h3 className="text-[clamp(28px,3.4vw,38px)] leading-none font-semibold tracking-[-0.035em]">
        {t(`projects.${k}.name`)}
      </h3>
      <p className="max-w-[52ch] text-[16px] leading-relaxed text-mute">{t(`projects.${k}.summary`)}</p>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[13.5px]">
        <span className="text-faint">{t("role")}</span>
        <span className="rounded-md border border-accent/25 bg-accent/[0.07] px-2 py-0.5 font-medium text-accent-soft">
          {t(`projects.${k}.role`)}
        </span>
      </div>

      <ul className="flex flex-col gap-2 text-[14.5px] text-ink-soft">
        {points.map((pt) => (
          <li key={pt} className="flex items-start gap-2.5">
            <svg aria-hidden viewBox="0 0 16 16" className="mt-1 size-3.5 shrink-0 text-accent" fill="none">
              <path d="m3.5 8.5 3 3 6-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {pt}
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-2">
        {project.stack.map((s) => (
          <Chip key={s}>{s}</Chip>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <span className="font-mono text-[12.5px] text-ink-soft">{t(`projects.${k}.metric`)}</span>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[13.5px] font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-accent"
        >
          {t("visit")}
          <ArrowOut />
        </a>
      </div>
    </>
  );
}
