/**
 * Zentrale Konfiguration für medIQ lab.
 *
 * Skool-Gruppe der Community (Info-Seite). Nur noch für Hinweise „in der Community
 * fragen“ und als Profil-Link (sameAs), nicht mehr für den Kauf.
 */
export const SKOOL_URL = "https://www.skool.com/med-iq-lab-9744/about";

/**
 * Mitgliedschaft „medIQ lab Community“ in zwei Laufzeiten (seit 06.12.2026, Entscheidung Noah),
 * Stripe-Konto „medIQ Lab by schlenker advisory“, je ein eigenes Produkt und ein eigener Zahlungslink:
 * - jahr: 29,99 € im Monat, Mindestlaufzeit 12 Monate (Link plink_1UjiYWE0hwgqnsaPnKoyEcjd)
 * - flex: 34,99 € im Monat, Mindestlaufzeit 3 Monate (Produkt prod_VlCLHbUdhAK1eF,
 *   Preis price_1UjfwjE0hwgqnsaPU0docA5v, Link plink_1Ujfy7E0hwgqnsaPfNwrt9wI)
 * Danach jeweils monatlich kündbar. Laufzeit, Gesamtbetrag und AGB-Hinweis stehen im Produktnamen
 * und in der Produktbeschreibung, die Stripe auf der Bezahlseite zeigt. Nach jedem Kauf lädt der Zap
 * „medIQ lab: Stripe-Kauf zu Skool-Zugang“ (Zapier-Konto von Hannah) in die Skool-Gruppe ein.
 * Allgemeine „Jetzt Platz sichern“-Buttons führen zur Auswahl (joinHref in lib/join.ts).
 */
export const PLAN_URLS = {
  jahr: "https://buy.stripe.com/dRm5kD4r14begc66Z07Vm05",
  flex: "https://buy.stripe.com/9B6aEX7Dd6jmbVQ4QS7Vm03",
} as const;

/** Instagram-Profil der Marke (Footer-Link, sameAs in JSON-LD). */
export const INSTAGRAM_URL = "https://www.instagram.com/mediq.lab/";

/** Kontakt-E-Mail (mit Bindestrich, lt. Kunde verbindlich). */
export const CONTACT_EMAIL = "info@mediq-lab.de";

/** Haupt-Navigation (echte Routen der Multipage-Site). */
export const NAV_LINKS = [
  { href: "/methode", label: "Methode" },
  { href: "/programm", label: "Programm" },
  { href: "/team", label: "Team" },
  { href: "/ueber", label: "Über uns" },
  { href: "/faq", label: "FAQ" },
  { href: "/kontakt", label: "Kontakt" },
] as const;

/**
 * Preise der Mitgliedschaft: 29,99 € im Monat bei 12 Monaten, 34,99 € im Monat bei 3 Monaten
 * Mindestlaufzeit (seit 06.12.2026). Anzeige-Texte stehen in `money` und `plans` der Wörterbücher.
 */
export const PRICING = {
  monthly: "34.99",
  monthlyYear: "29.99",
  lernplan: "49",
} as const;

/**
 * KI-Lernapp (Flutter-Web-App der Gründerinnen). Subdomain app.mediq-lab.de ist geplant,
 * DNS-Eintrag bei STRATO steht noch aus (Stand 15.11.2026).
 */
export const APP_URL = "https://app.mediq-lab.de";

/** Cal.com-Termine je Sprache. Infogespräch kostenlos, Lernplan 49 €. */
export type CalLinks = { info: string; lernplan: string };

/** Deutsche Termine. Konto „mediq-lab“ (lt. Hannah, 06.12.2026). Die früheren Konten
 *  hannah-schlenker-rblxpn und hannah-faith-mediqlab liefern 404. */
const CAL_DE: CalLinks = {
  info: "https://cal.com/mediq-lab/individuelles-infogesprach",
  lernplan: "https://cal.com/mediq-lab/lernplan",
};

/** Englische Termine für EN, FR und IT (wie das englische Video), lt. Kunde 06.12.2026. */
const CAL_EN: CalLinks | null = {
  info: "https://cal.com/mediq-lab/infomeeting",
  lernplan: "https://cal.com/mediq-lab/study-planning",
};

export function calLinks(lang: string): CalLinks {
  return lang === "de" ? CAL_DE : (CAL_EN ?? CAL_DE);
}

/**
 * Verknappungs-Hinweis (Pill im Hero und im Abschluss-CTA), lt. Kunde gewünscht.
 * Bitte mit der echten Zahl freier Plätze pflegen; auf `null` = ausgeblendet.
 */
export const SPOTS_LEFT: string | null = null;
