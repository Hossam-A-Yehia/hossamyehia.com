import Image from "next/image";
import { useTranslations } from "next-intl";
import { Reveal } from "./Reveal";
import { Eyebrow } from "./ui";

type Fact = { k: string; v: string };

export function About() {
  const t = useTranslations("about");
  const body = t.raw("body") as string[];
  const facts = t.raw("facts") as Fact[];

  return (
    <section id="about" aria-labelledby="about-title" className="container-page pt-32 sm:pt-40">
      <div className="grid items-center gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
        <Reveal className="relative mx-auto w-full max-w-[400px]">
          <div aria-hidden className="absolute -inset-6 -z-10 rounded-[40px] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-accent)_22%,transparent),transparent)] blur-xl" />
          <div className="glow-border rounded-[28px]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[27px] bg-bg-raised">
              <Image
                src="/hossam-portrait.webp"
                alt={t("title")}
                fill
                sizes="(min-width: 768px) 400px, 90vw"
                className="object-cover object-[50%_30%] saturate-[.85]"
              />
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg/80 to-transparent" />
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col gap-6">
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <h2 id="about-title" className="text-gradient text-[clamp(32px,4.6vw,52px)] leading-[1.02] font-semibold tracking-[-0.04em]">
            {t("title")}
          </h2>
          {body.map((p) => (
            <p key={p} className="max-w-[58ch] text-[17px] leading-relaxed text-mute">
              {p}
            </p>
          ))}
          <dl className="mt-2 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {facts.map((f) => (
              <div key={f.k} className="flex flex-col gap-1 bg-bg-raised px-5 py-4">
                <dt className="font-mono text-[11.5px] tracking-[0.1em] text-faint uppercase">{f.k}</dt>
                <dd className="text-[15px] text-ink-soft">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
