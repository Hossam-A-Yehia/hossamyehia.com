import { useTranslations } from "next-intl";
import { mobileApps } from "@/data/site";
import { Reveal } from "./Reveal";
import { ArrowOut, SectionHeading } from "./ui";

export function MobileApps() {
  const t = useTranslations("mobile");

  return (
    <section aria-labelledby="mobile-title" className="container-page pt-32 sm:pt-40">
      <SectionHeading id="mobile-title" eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {mobileApps.map((app, i) => (
          <Reveal as="li" key={app.key} delay={i * 0.06}>
            <a
              href={app.play}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col gap-5 rounded-[18px] border border-line bg-bg-raised p-5 transition-colors hover:border-line-strong"
            >
              {/* a tiny phone silhouette tinted with the accent */}
              <div aria-hidden className="flex h-28 items-end justify-center overflow-hidden rounded-[12px] bg-bg-sunken">
                <div
                  className="h-24 w-14 translate-y-3 rounded-t-[12px] border border-b-0 border-line-strong p-1.5 transition-transform duration-500 group-hover:translate-y-1"
                  style={{ background: "linear-gradient(180deg, color-mix(in oklab, var(--color-accent) 20%, transparent), transparent)" }}
                >
                  <div className="h-2 rounded-sm" style={{ background: "color-mix(in oklab, var(--color-accent) 70%, transparent)" }} />
                  <div className="mt-1.5 h-1.5 w-3/4 rounded-sm bg-white/15" />
                  <div className="mt-1 h-1.5 w-1/2 rounded-sm bg-white/10" />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-[16px] font-semibold tracking-tight">{t(`apps.${app.key}.name`)}</h3>
                <p className="text-[13.5px] leading-snug text-mute">{t(`apps.${app.key}.note`)}</p>
              </div>
              <span className="mt-auto inline-flex items-center gap-1 font-mono text-[12px] text-ink-soft group-hover:text-accent-soft">
                {t("store")}
                <ArrowOut />
              </span>
            </a>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
