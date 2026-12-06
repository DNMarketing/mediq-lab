/**
 * Zentrale Konfiguration für medIQ lab.
 *
 * Skool-Gruppe der Community (Info-Seite). Nur noch für Hinweise „in der Community
 * fragen“ und als Profil-Link (sameAs), nicht mehr für den Kauf.
 */
export const SKOOL_URL = "https://www.skool.com/med-iq-lab-9744/about";

/**
 * Alle Kauf-/Beitritts-CTAs: Stripe-Zahlungslink „medIQ lab Community“, 34,99 € im Monat
 * (Stripe-Konto medIQ Lab by schlenker advisory, Preis price_1UjfwjE0hwgqnsaPU0docA5v,
 * angelegt 06.12.2026). Nach der Zahlung lädt der Zap „medIQ lab: Stripe-Kauf zu
 * Skool-Zugang“ (Zapier-Konto von Hannah) die Person automatisch in die Skool-Gruppe ein.
 */
export const JOIN_URL = "https://buy.stripe.com/9B6aEX7Dd6jmbVQ4QS7Vm03";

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
 * Preis der Mitgliedschaft: 34,99 € im Monat (lt. Kunde, E-Mail vom 13.11.2026), Zahlung über Stripe.
 * Ersetzt das frühere Jahresmodell (399 €). Anzeige-Texte stehen in `money` der Wörterbücher.
 */
export const PRICING = {
  monthly: "34.99",
  lernplan: "49",
} as const;

/**
 * KI-Lernapp (Flutter-Web-App der Gründerinnen). Subdomain app.mediq-lab.de ist geplant,
 * DNS-Eintrag bei STRATO steht noch aus (Stand 15.11.2026).
 */
export const APP_URL = "https://app.mediq-lab.de";

/** Cal.com-Termine je Sprache. Infogespräch kostenlos, Lernplan 49 €. */
export type CalLinks = { info: string; lernplan: string };

/** Deutsche Termine. Seit Dezember 2026 auf dem Konto hannah-faith-mediqlab,
 *  das alte Konto hannah-schlenker-rblxpn gibt es nicht mehr (404, geprüft 06.12.2026). */
const CAL_DE: CalLinks = {
  info: "https://cal.com/hannah-faith-mediqlab/individuelles-infogesprach",
  lernplan: "https://cal.com/hannah-faith-mediqlab/lernplan",
};

/** Englische Termine für EN, FR und IT (wie das englische Video), lt. Kunde 06.12.2026. */
const CAL_EN: CalLinks | null = {
  info: "https://cal.com/hannah-faith-mediqlab/infomeeting",
  lernplan: "https://cal.com/hannah-faith-mediqlab/study-planning",
};

export function calLinks(lang: string): CalLinks {
  return lang === "de" ? CAL_DE : (CAL_EN ?? CAL_DE);
}

/**
 * Verknappungs-Hinweis (Pill im Hero und im Abschluss-CTA), lt. Kunde gewünscht.
 * Bitte mit der echten Zahl freier Plätze pflegen; auf `null` = ausgeblendet.
 */
export const SPOTS_LEFT: string | null = null;
