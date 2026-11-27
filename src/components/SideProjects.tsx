import { useTranslations } from "next-intl";
import { contact, sideProjects } from "@/data/site";
import { Reveal } from "./Reveal";
import { ArrowOut, Chip, SectionHeading } from "./ui";

export function SideProjects() {
  const t = useTranslations("projects");

  return (
    <section id="projects" aria-labelledby="projects-title" className="container-page pt-32 sm:pt-40">
      <SectionHeading id="projects-title" eyebrow={t("eyebrow")} title={t("title")} />

      <ul className="mt-12 grid gap-4 lg:grid-cols-3">
        {sideProjects.map((p, i) => (
          <Reveal as="li" key={p.key} delay={i * 0.06} className="flex flex-col gap-5 rounded-[18px] border border-line bg-bg-raised p-6">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="text-[20px] font-semibold tracking-tight">{t(`items.${p.key}.name`)}</h3>
              <span className="font-mono text-[12px] text-accent-soft">{t(`items.${p.key}.type`)}</span>
            </div>
            <p className="text-[14.5px] leading-relaxed text-mute">{t(`items.${p.key}.body`)}</p>
            <div className="flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <Chip key={s}>{s}</Chip>
              ))}
            </div>
            <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-4 text-[13.5px]">
              <ExtLink href={p.github}>{t("github")}</ExtLink>
              <ExtLink href={p.video}>{t("video")}</ExtLink>
              {p.demo ? <ExtLink href={p.demo}>{t("demo")}</ExtLink> : null}
            </div>
          </Reveal>
        ))}

        <Reveal as="li" delay={0.12}>
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex h-full min-h-[220px] flex-col justify-between overflow-hidden rounded-[18px] border border-dashed border-line-strong p-6 transition-colors hover:border-accent/50"
          >
            <div aria-hidden className="bg-grid absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,#000,transparent)]" />
            <svg aria-hidden viewBox="0 0 24 24" className="relative size-8 text-ink-soft" fill="currentColor">
              <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
            </svg>
            <div className="relative flex flex-col gap-2">
              <p className="flex items-center gap-1.5 text-[18px] font-semibold tracking-tight group-hover:text-accent-soft">
                {t("more")}
                <ArrowOut />
              </p>
              <p className="text-[14px] text-mute">{t("moreBody")}</p>
              <p className="font-mono text-[12px] text-faint" dir="ltr">github.com/Hossam-A-Yehia</p>
            </div>
          </a>
        </Reveal>
      </ul>
    </section>
  );
}

function ExtLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 font-medium text-ink-soft transition-colors hover:text-accent-soft"
    >
      {children}
      <ArrowOut />
    </a>
  );
}
