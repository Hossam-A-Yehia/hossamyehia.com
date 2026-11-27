import { useTranslations } from "next-intl";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./ui";

type Item = { title: string; body: string };

const icons = [
  // storefront
  <svg key="s" viewBox="0 0 24 24" fill="none" className="size-5"><path d="M4 9.5 5.5 4h13L20 9.5M4 9.5h16M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0M5.5 12v8h13v-8M10 20v-4.5h4V20" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg>,
  // app / puzzle
  <svg key="a" viewBox="0 0 24 24" fill="none" className="size-5"><path d="M9 4h6v3a1.5 1.5 0 0 0 3 0h2v6h-2a1.5 1.5 0 0 0 0 3h2v4h-6v-2a1.5 1.5 0 0 0-3 0v2H4v-6h2a1.5 1.5 0 0 0 0-3H4V7h5V4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg>,
  // gauge
  <svg key="g" viewBox="0 0 24 24" fill="none" className="size-5"><path d="M4.5 17a8 8 0 1 1 15 0M12 13l3.5-4M10.5 17h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>,
];

export function Shopify() {
  const t = useTranslations("shopify");
  const items = t.raw("items") as Item[];

  return (
    <section aria-labelledby="shopify-title" className="container-page pt-32 sm:pt-40">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <SectionHeading id="shopify-title" eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />
        <ul className="grid gap-4 sm:grid-cols-2">
          {items.map((it, i) => (
            <Reveal
              as="li"
              key={it.title}
              delay={i * 0.08}
              className={`glow-border hover:bg-[linear-gradient(180deg,color-mix(in_oklab,var(--color-accent)_55%,transparent),var(--color-bg-raised))] ${i === 2 ? "sm:col-span-2" : ""}`}
            >
              <div className="flex h-full flex-col gap-3 rounded-[17px] bg-bg-raised p-6">
                <span className="grid size-10 place-items-center rounded-[10px] border border-line-strong bg-bg-sunken text-accent">
                  {icons[i]}
                </span>
                <h3 className="text-[18px] font-semibold tracking-tight">{it.title}</h3>
                <p className="text-[14.5px] leading-relaxed text-mute">{it.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
