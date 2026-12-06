import Link from "next/link";
import { APP_URL, INSTAGRAM_URL, JOIN_URL } from "@/lib/config";
import { LOCALES, LOCALE_NAMES, localeHref, localePath, type Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/de";
import { Container } from "./ui/Container";
import { Logo } from "./Logo";
import { EkgLine } from "./ui/EkgLine";

const NAV: { key: keyof Dict["nav"]; path: string }[] = [
  { key: "methode", path: "/methode" },
  { key: "programm", path: "/programm" },
  { key: "team", path: "/team" },
  { key: "ueber", path: "/ueber" },
  { key: "shop", path: "/shop" },
  { key: "faq", path: "/faq" },
  { key: "kontakt", path: "/kontakt" },
];

export function Footer({
  lang,
  t,
  nav,
  languageLabel,
}: {
  lang: Locale;
  t: Dict["footer"];
  nav: Dict["nav"];
  languageLabel: string;
}) {
  const link = "inline-flex min-h-11 items-center text-sm text-ink-soft transition-colors hover:text-petrol-700 md:min-h-0";
  return (
    <footer data-mobilecta="hide" className="relative overflow-hidden border-t border-line bg-paper">
      {/* dezente EKG-Signatur als Markenelement */}
      <div className="pointer-events-none absolute inset-x-0 top-3 text-petrol-700/15" aria-hidden>
        <EkgLine beats={8} strokeWidth={1.4} className="h-8" />
      </div>

      <Container className="relative py-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:flex md:flex-row md:items-start md:justify-between md:gap-12">
          <div className="col-span-2 max-w-xs">
            <Logo />
            <p className="mt-3 font-display text-sm font-semibold text-petrol-700">{t.tagline}</p>
            <p className="mt-4 leading-relaxed text-ink-soft">{t.blurb}</p>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer me" className={`${link} mt-2 gap-2 md:mt-4`}>
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
              </svg>
              Instagram
            </a>
          </div>

          <nav aria-label={t.pages} className="row-span-2 flex flex-col md:gap-3">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-ink-mute md:mb-1">{t.pages}</p>
            {NAV.map((l) => (
              <Link key={l.key} href={localeHref(lang, l.path)} className={link}>
                {nav[l.key]}
              </Link>
            ))}
          </nav>

          <nav aria-label={t.start} className="flex flex-col md:gap-3">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-ink-mute md:mb-1">{t.start}</p>
            <a href={JOIN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm font-medium text-copper-600 transition-colors hover:text-copper-500 md:min-h-0">
              {t.joinCommunity}
            </a>
            <Link href={localeHref(lang, "/programm")} className={link}>
              {t.programmPreise}
            </Link>
            <a href={APP_URL} target="_blank" rel="noopener noreferrer" className={link}>
              {nav.app} ↗
            </a>
            <Link href={localeHref(lang, "/kontakt")} className={link}>
              {nav.kontakt}
            </Link>
          </nav>

          <nav aria-label={t.legal} className="flex flex-col md:gap-3">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-ink-mute md:mb-1">{t.legal}</p>
            <Link href={localeHref(lang, "/impressum")} className={link}>
              {t.impressum}
            </Link>
            <Link href={localeHref(lang, "/datenschutz")} className={link}>
              {t.datenschutz}
            </Link>
            <Link href={localeHref(lang, "/agb")} className={link}>
              {t.agb}
            </Link>
            <Link href={localeHref(lang, "/widerrufsbelehrung")} className={link}>
              {t.widerrufsbelehrung}
            </Link>
            {/* Kündigungsbutton (§ 312k BGB) und Widerrufsbutton (seit 19.06.2026): auf jeder Seite gut sichtbar */}
            <Link href={localeHref(lang, "/kuendigen")} className="inline-flex min-h-11 items-center text-sm font-semibold text-petrol-700 underline underline-offset-4 transition-colors hover:text-copper-600 md:min-h-0">
              {t.cancel}
            </Link>
            <Link href={localeHref(lang, "/widerrufen")} className="inline-flex min-h-11 items-center text-sm font-semibold text-petrol-700 underline underline-offset-4 transition-colors hover:text-copper-600 md:min-h-0">
              {t.withdraw}
            </Link>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-line pt-6 text-xs text-ink-mute sm:flex-row sm:items-center sm:justify-between">
          <p>{t.rights}</p>
          {/* Sprachversionen als echte Links im Server-HTML (Crawler, ohne JavaScript nutzbar) */}
          <nav aria-label={languageLabel} className="flex flex-wrap gap-x-5 md:gap-x-3 md:gap-y-1">
            {LOCALES.map((l) => (
              <a key={l} href={localePath(l, "/")} hrefLang={l} lang={l} aria-current={l === lang ? "true" : undefined} className="inline-flex min-h-11 items-center transition-colors hover:text-petrol-700 md:min-h-0">
                {LOCALE_NAMES[l]}
              </a>
            ))}
          </nav>
          <p>{t.disclaimer}</p>
        </div>
      </Container>
    </footer>
  );
}
