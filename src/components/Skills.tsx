import { useTranslations } from "next-intl";
import { skills } from "@/data/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./ui";

export function Skills() {
  const t = useTranslations("skills");
  const groups = Object.keys(skills) as (keyof typeof skills)[];
  const marquee = [...skills.core, ...skills.ui.slice(0, 3), ...skills.data.slice(0, 3)];

  return (
    <section aria-labelledby="skills-title" className="pt-32 sm:pt-40">
      <div className="container-page">
        <SectionHeading id="skills-title" eyebrow={t("eyebrow")} title={t("title")} />
      </div>

      {/* moving strip of the core stack */}
      <div
        aria-hidden
        className="mt-12 overflow-hidden border-y border-line py-5 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"
        dir="ltr"
      >
        <div className="flex w-max gap-10 [animation:marquee_40s_linear_infinite]">
          {[...marquee, ...marquee].map((s, i) => (
            <span key={i} className="flex items-center gap-10 text-[clamp(22px,3vw,34px)] font-semibold tracking-[-0.03em] text-line-strong">
              {s}
              <span className="size-1.5 rounded-full bg-accent/60" />
            </span>
          ))}
        </div>
      </div>

      <div className="container-page">
        <dl className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((g, i) => (
            <Reveal key={g} delay={i * 0.05} className="flex flex-col gap-3 border-t border-line pt-5">
              <dt className="font-mono text-[12.5px] tracking-[0.1em] text-faint uppercase">{t(`groups.${g}`)}</dt>
              <dd className="flex flex-wrap gap-x-4 gap-y-1.5 text-[15.5px] text-ink-soft" dir="ltr">
                {skills[g].map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
