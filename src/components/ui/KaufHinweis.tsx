import Link from "next/link";
import { localeHref, type Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/de";

/** Kurzer Hinweis unter Kauf-Buttons: AGB und Widerrufsbelehrung vor dem Wechsel zu Stripe (auf dunklen Preis-Karten). */
export function KaufHinweis({ lang, t, className = "" }: { lang: Locale; t: Dict["kaufHinweis"]; className?: string }) {
  const link = "underline underline-offset-2 transition-colors hover:text-paper-light";
  return (
    <p className={`text-center text-xs text-paper/60 ${className}`}>
      {t.a1}
      <Link href={localeHref(lang, "/agb")} className={link}>{t.agb}</Link>
      {t.a2}
      <Link href={localeHref(lang, "/widerrufsbelehrung")} className={link}>{t.wr}</Link>
      {t.a3}
    </p>
  );
}
