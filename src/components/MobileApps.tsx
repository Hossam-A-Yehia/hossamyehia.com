import Image from "next/image";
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
        {mobileApps.map((app, i) => {
          const name = t(`apps.${app.key}.name`);
          return (
            <Reveal as="li" key={app.key} delay={i * 0.06} className="group flex flex-col gap-5 rounded-[18px] border border-line bg-bg-raised p-5 transition-colors hover:border-line-strong">
              {/* phone frame: a real screen when we have one, a neutral placeholder otherwise */}
              <div className="flex h-[300px] items-end justify-center overflow-hidden rounded-[12px] bg-bg-sunken pt-6">
                <div className="relative h-full w-[150px] translate-y-6 rounded-t-[26px] border-[5px] border-b-0 border-line-strong bg-bg transition-transform duration-500 group-hover:translate-y-3">
                  {app.screen ? null : (
                    <span aria-hidden className="absolute top-2 left-1/2 z-10 h-[14px] w-[46px] -translate-x-1/2 rounded-full bg-line-strong" />
                  )}
                  <div className="absolute inset-0 overflow-hidden rounded-t-[21px]">
                    {app.screen ? (
                      <Image src={app.screen} alt={name} fill sizes="150px" className="object-cover object-top" />
                    ) : (
                      <div aria-hidden className="flex flex-col gap-2 px-3 pt-8">
                        <div className="h-3 w-2/3 rounded bg-line-strong" />
                        <div className="h-16 rounded-lg bg-bg-raised" />
                        <div className="h-2.5 w-3/4 rounded bg-line" />
                        <div className="h-2.5 w-1/2 rounded bg-line" />
                        <div className="h-16 rounded-lg bg-bg-raised" />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <h3 className="text-[16px] font-semibold tracking-tight">{name}</h3>
                <p className="text-[13.5px] leading-snug text-mute">{t(`apps.${app.key}.note`)}</p>
              </div>

              <div className="mt-auto flex flex-wrap gap-2">
                <StoreLink href={app.play} label={t("play")} />
                <StoreLink href={app.appStore} label={t("appStore")} />
              </div>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}

function StoreLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 rounded-full border border-line-strong px-3 py-1.5 text-[12.5px] text-ink-soft transition-colors hover:border-faint hover:text-ink"
    >
      {label}
      <ArrowOut />
    </a>
  );
}
