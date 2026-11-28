import { useTranslations } from "next-intl";
import { contact } from "@/data/site";
import { HeroStage } from "./HeroStage";
import { Download } from "./ui";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <HeroStage
        labels={{
          chat: {
            title: t("chat.title"),
            message: t("chat.message"),
            confirm: t("chat.confirm"),
            edit: t("chat.edit"),
            editReply: t("chat.editReply"),
            confirmed: t("chat.confirmed"),
            edited: t("chat.edited"),
          },
          order: {
            id: t("order.id"),
            meta: t("order.meta"),
            total: t("order.total"),
            amount: t("order.amount"),
            new: t("order.new"),
            confirmed: t("order.confirmed"),
          },
          toggle: { label: t("toggle.label"), sub: t("toggle.sub") },
          chart: { label: t("chart.label"), value: t("chart.value"), days: t.raw("chart.days") as string[] },
          search: t("search"),
        }}
      >
        <div className="relative z-10 mx-auto flex max-w-[720px] flex-col items-center px-5 text-center">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-bg-raised/80 px-3.5 py-1.5 text-[13.5px] text-ink-soft backdrop-blur">
            <span aria-hidden className="size-1.5 rounded-full bg-accent [animation:pulse-dot_2.4s_ease-in-out_infinite]" />
            {t("hello")}
          </p>

          <h1
            id="hero-title"
            className="mt-7 text-[clamp(40px,6.6vw,70px)] leading-[1.04] font-semibold tracking-[-0.045em] text-ink rtl:text-[clamp(34px,5.2vw,56px)] rtl:font-bold"
          >
            <span className="block text-ink-soft/80">{t("titleA")}</span>
            {t("titleB1")} <span className="whitespace-nowrap text-accent">{t("titleHighlight")}</span> {t("titleB2")}
          </h1>

          <p className="mt-6 max-w-[50ch] text-[clamp(16px,2vw,18px)] leading-relaxed text-mute">{t("lead")}</p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#work"
              className="rounded-[11px] bg-accent px-5 py-3 text-[14.5px] font-semibold text-on-accent shadow-[0_10px_30px_-12px_var(--color-accent)] transition-transform hover:-translate-y-0.5"
            >
              {t("ctaWork")}
            </a>
            <a
              href={contact.cv}
              target="_blank"
              rel="noopener"
              className="flex items-center gap-2 rounded-[11px] border border-line-strong bg-bg/40 px-5 py-3 text-[14.5px] font-semibold text-ink transition-colors hover:border-faint"
            >
              <Download />
              {t("ctaCv")}
            </a>
          </div>

          <p className="mt-6 hidden font-mono text-[12px] text-faint xl:block">{t("demoNote")}</p>
        </div>
      </HeroStage>
    </section>
  );
}
