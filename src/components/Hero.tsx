import Image from "next/image";
import { useTranslations } from "next-intl";
import { contact } from "@/data/site";
import { ArrowOut, Download } from "./ui";

export function Hero() {
  const t = useTranslations("hero");

  const social = [
    { label: "GitHub", href: contact.github },
    { label: "LinkedIn", href: contact.linkedin },
    { label: t("email"), href: `mailto:${contact.email}` },
  ];

  return (
    <section id="top" aria-labelledby="hero-title" className="container-page pt-[calc(env(safe-area-inset-top,0px)+120px)] pb-20 lg:pt-[calc(env(safe-area-inset-top,0px)+150px)] lg:pb-28">
      <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div className="flex flex-col">
          <p className="flex items-center gap-2.5 text-[14px] text-mute">
            <span aria-hidden className="size-2 rounded-full bg-accent-soft" />
            {t("status")}
          </p>

          <h1
            id="hero-title"
            className="mt-6 text-[clamp(44px,7vw,80px)] leading-[1] font-bold tracking-[-0.05em] text-ink rtl:text-[clamp(38px,6vw,68px)]"
          >
            {t("titleA")}
            <span className="block font-semibold text-mute">{t("titleB")}</span>
          </h1>

          <p className="mt-6 max-w-[44ch] text-[clamp(16px,1.8vw,19px)] leading-relaxed text-mute">{t("lead")}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="rounded-[10px] bg-accent px-5 py-3.5 text-[15px] font-semibold text-on-accent transition-opacity hover:opacity-90"
            >
              {t("ctaWork")}
            </a>
            <a
              href={contact.cv}
              target="_blank"
              rel="noopener"
              className="flex items-center gap-2 rounded-[10px] border border-line-strong px-5 py-3.5 text-[15px] font-semibold text-ink transition-colors hover:border-faint"
            >
              <Download />
              {t("ctaCv")}
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-mute">
            {social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
                >
                  {s.label}
                  <ArrowOut className="text-faint" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[440px] lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] border border-line-strong bg-bg-raised">
            <Image
              src="/hossam-photo-v1.webp"
              alt={t("photoAlt")}
              fill
              priority
              sizes="(min-width: 1024px) 460px, 90vw"
              className="object-cover object-[50%_30%]"
            />
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 rounded-[14px] border border-line-strong bg-bg/85 px-4 py-3.5 backdrop-blur-md">
              <div className="min-w-0">
                <p className="text-[14px] font-semibold text-ink">{t("tagRole")}</p>
                <p className="mt-0.5 text-[12.5px] text-mute">{t("tagNow")}</p>
              </div>
              <div className="text-end leading-none">
                <p className="text-[26px] font-bold tracking-[-0.03em] text-ink tabular-nums">{t("years")}</p>
                <p className="mt-1 text-[12px] text-mute">{t("yearsLabel")}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
