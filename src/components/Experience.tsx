import { useTranslations } from "next-intl";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./ui";

type Job = { company: string; role: string; period: string; place: string; points: string[] };

export function Experience() {
  const t = useTranslations("experience");
  const jobs = t.raw("jobs") as Job[];

  return (
    <section id="experience" aria-labelledby="experience-title" className="container-page pt-32 sm:pt-40">
      <SectionHeading id="experience-title" eyebrow={t("eyebrow")} title={t("title")} />

      <ol className="relative mt-14 border-s border-line ps-0">
        {jobs.map((job, i) => (
          <Reveal as="li" key={job.company} delay={i * 0.06} className="relative pb-14 ps-8 last:pb-0 sm:ps-12">
            <span
              aria-hidden
              className={`absolute -start-[5px] top-2 size-[9px] rounded-full ${
                i === 0 ? "bg-accent shadow-[0_0_14px_var(--color-accent)]" : "border border-line-strong bg-bg"
              }`}
            />
            <div className="grid gap-4 md:grid-cols-[220px_minmax(0,1fr)] md:gap-10">
              <div className="flex flex-col gap-1">
                <p className="font-mono text-[12.5px] text-ink-soft tabular-nums">{job.period}</p>
                <p className="text-[13px] text-faint">{job.place}</p>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="text-[22px] font-semibold tracking-tight">
                  {job.company}
                  <span className="ms-2 text-[15px] font-normal text-mute">· {job.role}</span>
                </h3>
                <ul className="flex flex-col gap-2 text-[15px] leading-relaxed text-mute">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span aria-hidden className="mt-[11px] h-px w-3 shrink-0 bg-faint" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
