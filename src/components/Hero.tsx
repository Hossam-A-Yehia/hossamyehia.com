import Image from "next/image";
import { useTranslations } from "next-intl";
import { contact } from "@/data/site";
import { Spotlight } from "./Spotlight";
import { Download } from "./ui";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <Spotlight className="pt-[calc(env(safe-area-inset-top,0px)+150px)] pb-24 sm:pb-32">
        {/* grid, faded out toward the edges */}
        <div
          aria-hidden
          className="bg-grid absolute inset-0 -z-10 opacity-70 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_30%,transparent_75%)]"
        />
        {/* warm glow from above */}
        <div
          aria-hidden
          className="absolute start-1/2 -top-40 -z-10 h-[320px] w-[min(820px,100%)] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-amber)_28%,transparent),transparent)] blur-2xl rtl:translate-x-1/2"
        />

        <div className="container-page relative z-10 flex flex-col items-center text-center">
          <div className="flex items-center gap-3.5">
            <span className="relative size-16 shrink-0 rounded-full p-[2px] bg-gradient-to-br from-amber via-amber/30 to-transparent">
              <Image
                src="/hossam.webp"
                alt={t("name")}
                width={128}
                height={128}
                priority
                className="size-full rounded-full object-cover ring-2 ring-bg"
              />
            </span>
            <div className="text-start leading-tight">
              <p className="text-[15px] font-semibold">{t("name")}</p>
              <p className="text-[13px] text-mute">
                {t("role")} · {t("location")}
              </p>
            </div>
          </div>

          <p className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-amber/25 bg-amber/[0.06] px-3.5 py-1.5 text-[13px] text-amber-soft">
            <span aria-hidden className="size-1.5 rounded-full bg-amber [animation:pulse-dot_2.4s_ease-in-out_infinite]" />
            {t("badge")}
          </p>

          <h1
            id="hero-title"
            className="text-gradient mt-7 max-w-[16ch] text-[clamp(44px,8vw,88px)] leading-[0.98] font-semibold tracking-[-0.045em]"
          >
            {t("titleA")} <br className="hidden sm:block" />
            {t("titleB")}
          </h1>

          <p className="mt-7 max-w-[58ch] text-[clamp(16px,2vw,18.5px)] leading-relaxed text-mute">{t("lead")}</p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#work"
              className="rounded-[11px] bg-ink px-5 py-3 text-[14.5px] font-semibold text-black transition-transform hover:-translate-y-0.5"
            >
              {t("ctaWork")}
            </a>
            <a
              href={contact.cv}
              target="_blank"
              rel="noopener"
              className="flex items-center gap-2 rounded-[11px] border border-line-strong px-5 py-3 text-[14.5px] font-semibold text-ink transition-colors hover:border-faint"
            >
              <Download />
              {t("ctaCv")}
            </a>
          </div>

          <p className="mt-8 flex items-center gap-2 font-mono text-[12.5px] text-faint">
            <span aria-hidden className="size-1.5 rounded-full bg-emerald-400" />
            {t("available")}
          </p>
        </div>
      </Spotlight>
    </section>
  );
}
