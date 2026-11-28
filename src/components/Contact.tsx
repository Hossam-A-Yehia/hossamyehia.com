import { useTranslations } from "next-intl";
import { contact } from "@/data/site";
import { CopyEmail } from "./CopyEmail";
import { Spotlight } from "./Spotlight";
import { ArrowOut, Download, Eyebrow } from "./ui";

export function Contact() {
  const t = useTranslations("contact");
  const tn = useTranslations("nav");
  const year = 2026;

  return (
    <footer id="contact" aria-labelledby="contact-title" className="relative mt-32 overflow-hidden border-t border-line sm:mt-40">
      <Spotlight className="pb-[calc(env(safe-area-inset-bottom,0px)+40px)]">
        <div aria-hidden className="bg-grid absolute inset-0 -z-0 opacity-50 [mask-image:radial-gradient(ellipse_60%_70%_at_50%_0%,#000,transparent)]" />
        <div className="container-page relative z-10 flex flex-col gap-8 pt-24 sm:pt-32">
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <h2 id="contact-title" className="text-gradient max-w-[18ch] text-[clamp(36px,6.4vw,72px)] leading-[1] font-semibold tracking-[-0.045em]">
            {t("title")}
          </h2>
          <p className="max-w-[52ch] text-[17px] leading-relaxed text-mute">{t("lead")}</p>

          <CopyEmail email={contact.email} copy={t("copy")} copied={t("copied")} />

          <div className="flex flex-wrap gap-3 pt-2">
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-[11px] border border-line-strong px-4 py-2.5 text-[14px] font-medium transition-colors hover:border-faint">
              LinkedIn <ArrowOut />
            </a>
            <a href={contact.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-[11px] border border-line-strong px-4 py-2.5 text-[14px] font-medium transition-colors hover:border-faint">
              GitHub <ArrowOut />
            </a>
            <a href={contact.cv} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-[11px] bg-ink px-4 py-2.5 text-[14px] font-semibold text-black">
              <Download /> {t("cv")}
            </a>
          </div>

          <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-[13px] text-faint">
            <p>© {year} {tn("name")}</p>
            <p>{t("footer")}</p>
          </div>
        </div>
      </Spotlight>
    </footer>
  );
}
