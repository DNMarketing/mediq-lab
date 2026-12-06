import { localePath, type Locale } from "@/i18n/config";

/**
 * Allgemeine „Jetzt Platz sichern“-Buttons führen seit 06.12.2026 zur Auswahl der Laufzeit
 * (Preisbereich #zugang auf /programm), nicht mehr direkt zu Stripe. Die Zahlungslinks je
 * Laufzeit stehen in PLAN_URLS (lib/config.ts).
 */
export function joinHref(lang: Locale): string {
  return `${localePath(lang, "/programm")}#zugang`;
}
