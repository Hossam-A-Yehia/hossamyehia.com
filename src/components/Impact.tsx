import { useTranslations } from "next-intl";
import { Reveal } from "./Reveal";

type Item = { value: string; label: string };

export function Impact() {
  const t = useTranslations("impact");
  const items = t.raw("items") as Item[];

  return (
    <section aria-label={t("label")} className="container-page">
      <ul className="grid grid-cols-2 overflow-hidden rounded-[20px] border border-line bg-bg-raised/60 lg:grid-cols-4">
        {items.map((it, i) => (
          <Reveal
            as="li"
            key={it.value}
            delay={i * 0.06}
            className="flex flex-col gap-3 border-line p-6 sm:p-8 [&:nth-child(odd)]:border-e max-lg:[&:nth-child(-n+2)]:border-b lg:border-e lg:last:border-e-0"
          >
            <span className="text-[clamp(36px,5vw,52px)] leading-none font-semibold tracking-[-0.04em] tabular-nums">
              {it.value}
            </span>
            <span className="text-[14px] leading-snug text-mute">{it.label}</span>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
