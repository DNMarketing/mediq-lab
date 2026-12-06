/**
 * Automatische Kündigung der medIQ lab Mitgliedschaft (seit 06.12.2026).
 *
 * Netlify ruft diese Funktion nach jeder gültigen Formular-Übermittlung auf (Event „submission-created“).
 * Für das Formular „kuendigung“ (Seite /kuendigen) passiert Folgendes:
 *  1. Stripe-Abo der Community zur angegebenen E-Mail suchen (Preise unten, 3 oder 12 Monate Mindestlaufzeit).
 *  2. Enddatum berechnen: frühestens Ende der Mindestlaufzeit, danach Ende des laufenden Abrechnungsmonats.
 *     Hat die Person ein späteres Datum gewünscht, gilt das Ende des Abrechnungsmonats, in dem es liegt.
 *  3. Kündigung in Stripe eintragen (cancel_at bzw. cancel_at_period_end).
 *  4. Eingangsbestätigung mit genauem Enddatum über den Zapier-Hook an die Person schicken.
 * Klappt etwas nicht automatisch (außerordentliche Kündigung, App-Abo, kein Abo zur E-Mail, Fehler),
 * geht die allgemeine Bestätigung raus und info@mediq-lab.de bekommt einen Hinweis zum manuellen Prüfen.
 *
 * Umgebungsvariablen (Netlify, nur Functions): STRIPE_KUENDIGUNG_KEY (eingeschränkter Schlüssel:
 * Customers lesen, Subscriptions schreiben), ZAPIER_BESTAETIGUNG_URL (Catch Hook des Zaps
 * „medIQ lab: Kündigung zu Eingangsbestätigung“). Das Repo ist öffentlich: keine Geheimnisse im Code.
 */

/** Community-Preise mit Mindestlaufzeit in Monaten */
export const PLAENE = {
  price_1UjfwjE0hwgqnsaPU0docA5v: 3, // 34,99 € im Monat, Produkt prod_VlCLHbUdhAK1eF
  price_1UjiXRE0hwgqnsaPyub0geRZ: 12, // 29,99 € im Monat, Produkt prod_VlF16dV38kcsGw
};

const INTERN = "info@mediq-lab.de";
const LOCALE = { de: "de-DE", en: "en-GB", fr: "fr-FR", it: "it-IT" };
const LAUFEND = ["active", "trialing", "past_due", "unpaid"];

/** Monate zu einem Stripe-Zeitstempel addieren wie Stripe: gleicher Tag wie der Anker, sonst Monatsletzter */
export function plusMonate(anker, monate) {
  const a = new Date(anker * 1000);
  const ziel = new Date(Date.UTC(a.getUTCFullYear(), a.getUTCMonth() + monate, 1, a.getUTCHours(), a.getUTCMinutes(), a.getUTCSeconds()));
  const tage = new Date(Date.UTC(ziel.getUTCFullYear(), ziel.getUTCMonth() + 1, 0)).getUTCDate();
  ziel.setUTCDate(Math.min(a.getUTCDate(), tage));
  return Math.floor(ziel.getTime() / 1000);
}

/** Erste Abrechnungsgrenze (Anker + k Monate, k ≥ 1), die nicht vor `ab` liegt */
export function naechsteGrenze(anker, ab) {
  for (let k = 1; k < 1200; k++) {
    const g = plusMonate(anker, k);
    if (g >= ab) return g;
  }
  throw new Error("keine Abrechnungsgrenze gefunden");
}

/**
 * Enddatum der Mitgliedschaft.
 * @param {{ start: number, anker: number, mindestMonate: number, jetzt: number, wunsch?: number|null }} p
 * @returns {{ ende: number, zumPeriodenende: boolean }}
 */
export function berechneEnde({ start, anker, mindestMonate, jetzt, wunsch = null }) {
  const mindestEnde = plusMonate(start, mindestMonate);
  const periodenEnde = naechsteGrenze(anker, jetzt + 1);
  let ende = naechsteGrenze(anker, Math.max(mindestEnde, jetzt + 1));
  if (wunsch && wunsch > ende) ende = naechsteGrenze(anker, wunsch);
  return { ende, zumPeriodenende: ende === periodenEnde };
}

async function stripe(pfad, { methode = "GET", form } = {}) {
  const res = await fetch(`https://api.stripe.com/v1/${pfad}`, {
    method: methode,
    headers: {
      Authorization: `Bearer ${process.env.STRIPE_KUENDIGUNG_KEY}`,
      ...(form ? { "Content-Type": "application/x-www-form-urlencoded" } : {}),
    },
    body: form ? new URLSearchParams(form).toString() : undefined,
  });
  const json = await res.json();
  if (!res.ok) throw new Error(`Stripe ${res.status}: ${json?.error?.message || "unbekannter Fehler"}`);
  return json;
}

async function sende(email, bestaetigung, extra = {}) {
  const url = process.env.ZAPIER_BESTAETIGUNG_URL;
  if (!url) throw new Error("ZAPIER_BESTAETIGUNG_URL fehlt");
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    // gleiche Struktur wie die Netlify-Formulardaten, damit der Zap „Data Email“ und „Data Bestaetigung“ findet
    body: JSON.stringify({ data: { email, bestaetigung, ...extra } }),
  });
  if (!res.ok) throw new Error(`Zapier ${res.status}`);
}

/** Aktives Community-Abo zur E-Mail (neuestes zuerst) */
async function findeAbo(email) {
  const kunden = await stripe(`customers?email=${encodeURIComponent(email)}&limit=20`);
  const abos = [];
  for (const k of kunden.data || []) {
    const liste = await stripe(`subscriptions?customer=${k.id}&status=all&limit=20`);
    for (const s of liste.data || []) {
      if (!LAUFEND.includes(s.status)) continue;
      const item = (s.items?.data || []).find((i) => PLAENE[i.price?.id]);
      if (item) abos.push({ abo: s, item, mindestMonate: PLAENE[item.price.id] });
    }
  }
  abos.sort((a, b) => b.abo.created - a.abo.created);
  return abos[0] || null;
}

function datumText(sek, sprache) {
  return new Date(sek * 1000).toLocaleDateString(LOCALE[sprache] || "de-DE", { dateStyle: "long", timeZone: "Europe/Berlin" });
}

/** Kern der Verarbeitung, auch lokal testbar */
export async function verarbeite(daten, jetzt = Math.floor(Date.now() / 1000)) {
  const email = String(daten.email || "").trim().toLowerCase();
  const sprache = String(daten.sprache || "de");
  const fallback = String(daten.bestaetigung || "");
  const vorlage = String(daten.vorlage || "");
  const art = String(daten.art || "");
  const vertrag = String(daten.vertrag || "");
  const name = String(daten.name || "").trim();

  const manuell = async (grund) => {
    if (fallback) await sende(email, fallback);
    await sende(INTERN, [
      "INTERN, nicht an Kunden weiterleiten.",
      "",
      `Kündigung von ${name || "?"} (${email}) konnte nicht automatisch in Stripe eingetragen werden.`,
      `Grund: ${grund}`,
      `Vertrag laut Formular: ${vertrag}`,
      `Art: ${art}`,
      "",
      "Bitte in Stripe das Abo prüfen, das Ende eintragen und der Person das genaue Enddatum mailen.",
    ].join("\n"));
    return { status: "manuell", grund };
  };

  if (!email) return { status: "ohne E-Mail" };
  if (/außerordentlich|extraordinary|for cause|extraordinaire|giusta causa/i.test(art)) return manuell("außerordentliche Kündigung, bitte Grund prüfen");
  if (/app/i.test(vertrag) && !/community|communauté/i.test(vertrag)) return manuell("Abo der KI-Lernapp (wird nicht automatisch gekündigt)");
  if (!process.env.STRIPE_KUENDIGUNG_KEY) return manuell("Stripe-Schlüssel fehlt in Netlify");

  try {
    const treffer = await findeAbo(email);
    if (!treffer) return manuell("kein laufendes Community-Abo zu dieser E-Mail in Stripe gefunden");
    const { abo, item, mindestMonate } = treffer;

    const wunschDatum = /^\d{4}-\d{2}-\d{2}$/.test(String(daten.datum || "")) ? Math.floor(Date.parse(`${daten.datum}T00:00:00Z`) / 1000) : null;
    const { ende, zumPeriodenende } = berechneEnde({
      start: abo.start_date,
      anker: abo.billing_cycle_anchor,
      mindestMonate,
      jetzt,
      wunsch: wunschDatum,
    });

    const form = zumPeriodenende
      ? { cancel_at_period_end: "true" }
      : { cancel_at: String(ende), proration_behavior: "none" };
    await stripe(`subscriptions/${abo.id}`, { methode: "POST", form: { ...form, "metadata[kuendigung_eingang]": new Date(jetzt * 1000).toISOString() } });

    const text = vorlage && vorlage.includes("[[ENDE]]") ? vorlage.replaceAll("[[ENDE]]", datumText(ende, sprache)) : fallback;
    await sende(email, text);
    return { status: "eingetragen", abo: abo.id, ende, mindestMonate, item: item.id };
  } catch (e) {
    return manuell(`technischer Fehler: ${e.message}`);
  }
}

export const handler = async (event) => {
  try {
    const { payload } = JSON.parse(event.body || "{}");
    if (!payload || payload.form_name !== "kuendigung") return { statusCode: 200, body: "nicht zuständig" };
    const ergebnis = await verarbeite(payload.data || {});
    console.log("kuendigung", JSON.stringify(ergebnis));
    return { statusCode: 200, body: JSON.stringify(ergebnis) };
  } catch (e) {
    console.error("kuendigung fehlgeschlagen", e);
    return { statusCode: 200, body: "Fehler protokolliert" };
  }
};
