import { useLocale, useTranslations } from "next-intl";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { contact } from "@/data/site";
import { Download } from "./ui";

export function Nav() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const other = routing.locales.find((l) => l !== locale);
  const links = [
    { href: "#about", label: t("about") },
    { href: "#work", label: t("work") },
    { href: "#experience", label: t("experience") },
    { href: "#projects", label: t("projects") },
    { href: "#contact", label: t("contact") },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top,0px)]">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:rounded-md focus:bg-ink focus:px-3 focus:py-2 focus:text-bg">
        {t("skip")}
      </a>
      <div className="container-page flex h-[72px] items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5 text-[15px] font-semibold tracking-tight">
          <span aria-hidden className="grid size-7 place-items-center rounded-[8px] bg-accent font-mono text-[11px] font-bold text-on-accent">
            HY
          </span>
          <span className="hidden sm:inline">Hossam Yehia</span>
        </a>

        <nav aria-label="Primary" className="hidden rounded-full border border-line bg-bg/60 p-1 backdrop-blur-xl md:block">
          <ul className="flex items-center gap-1 text-[13.5px] text-mute">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="block rounded-full px-3.5 py-1.5 transition-colors hover:bg-white/[0.06] hover:text-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {other ? (
            <Link
              href="/"
              locale={other}
              className="rounded-full border border-line px-3 py-1.5 text-[13px] text-mute backdrop-blur-xl transition-colors hover:text-ink"
            >
              {t("language")}
            </Link>
          ) : null}
          <a
            href={contact.cv}
            target="_blank"
            rel="noopener"
            className="flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-[13px] font-semibold text-black transition-transform hover:-translate-y-px"
          >
            <Download />
            {t("cv")}
          </a>
        </div>
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-bg via-bg/80 to-transparent" />
    </header>
  );
}
