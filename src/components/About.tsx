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
      <div className="grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
        <div className="flex flex-col gap-6">
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <h2 id="about-title" className="text-[clamp(32px,4.6vw,52px)] leading-[1.02] font-semibold tracking-[-0.04em] text-ink">
            {t("title")}
          </h2>
          {body.map((p) => (
            <p key={p} className="max-w-[58ch] text-[17px] leading-relaxed text-mute">
              {p}
            </p>
          ))}
        </div>

        <Reveal className="self-end">
          <dl className="divide-y divide-line border-y border-line">
            {facts.map((f) => (
              <div key={f.k} className="flex items-baseline justify-between gap-6 py-4">
                <dt className="font-mono text-[12px] tracking-[0.1em] text-faint uppercase">{f.k}</dt>
                <dd className="text-end text-[15px] text-ink-soft">{f.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
