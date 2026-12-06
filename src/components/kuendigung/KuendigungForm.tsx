"use client";
import { useState } from "react";

/**
 * Kündigungsformular (§ 312k BGB): Netlify Forms wie das Kontaktformular.
 * Vor dem Absenden werden die Angaben mit Zeitstempel in sessionStorage gelegt,
 * damit die Bestätigungsseite sie anzeigen und zum Speichern/Drucken anbieten kann.
 */
type T = {
  title: string; honeypot: string; contract: string; contractCommunity: string; contractApp: string;
  name: string; email: string; emailHint: string; type: string; typeOrdinary: string; typeExtraordinary: string;
  reason: string; reasonHint: string; date: string; dateNext: string; dateCustom: string; dateLabel: string;
  submit: string; note: string;
};
type Mail = { hello: string; intro: string; term: string; end: string; access: string; received: string; contract: string; type: string; date: string; reason: string; email: string; questions: string; regards: string; team: string; company: string };

const input =
  "w-full rounded-card border border-line-strong bg-paper-light px-4 py-3 text-ink placeholder:text-ink-mute transition-colors focus:border-petrol-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-500 focus-visible:ring-offset-2 focus-visible:ring-offset-paper";
const radio = "flex cursor-pointer items-start gap-3 rounded-card border border-line-strong bg-paper-light px-4 py-3 text-ink has-[:checked]:border-petrol-700 has-[:checked]:bg-petrol-50";

export function KuendigungForm({ t, m, lang, locale, action }: { t: T; m: Mail; lang: string; locale: string; action: string }) {
  const [art, setArt] = useState("ordentlich");
  const [zeit, setZeit] = useState("naechstmoeglich");

  const merken = (e: React.FormEvent<HTMLFormElement>) => {
    const form = e.currentTarget;
    const d = new FormData(form);
    const zeile = (k: string) => String(d.get(k) || "").trim();
    const jetzt = new Date();
    const zum = zeile("zum") === t.dateCustom && zeile("datum")
      ? new Date(zeile("datum") + "T12:00:00").toLocaleDateString(locale, { dateStyle: "long" })
      : t.dateNext;
    const eingang = jetzt.toLocaleString(locale, { dateStyle: "long", timeStyle: "short", timeZone: "Europe/Berlin" });
    // Texte der Eingangsbestätigung (§ 312k BGB). Die Netlify-Funktion submission-created trägt die Kündigung
    // in Stripe ein und schickt „vorlage“ mit dem berechneten Enddatum statt [[ENDE]]; klappt das nicht,
    // geht „bestaetigung“ (ohne genaues Datum) raus und info@ bekommt einen Hinweis.
    const kopf = [
      `${m.hello} ${zeile("name")},`, "", m.intro, "",
      `${m.received}: ${eingang}`, `${m.contract}: ${zeile("vertrag")}`, `${m.type}: ${zeile("art")}`, `${m.date}: ${zum}`,
    ];
    const angaben = [...(zeile("grund") ? [`${m.reason}: ${zeile("grund")}`] : []), `${m.email}: ${zeile("email")}`];
    const schluss = ["", m.questions, "", m.regards, m.team, "", m.company];
    const text = [...kopf, ...angaben, "", m.term, ...schluss].join("\n");
    const vorlage = [...kopf, `${m.end}: [[ENDE]]`, ...angaben, "", m.access, ...schluss].join("\n");
    const feld = form.querySelector<HTMLInputElement>('input[name="bestaetigung"]');
    if (feld) feld.value = text;
    const feldVorlage = form.querySelector<HTMLInputElement>('input[name="vorlage"]');
    if (feldVorlage) feldVorlage.value = vorlage;
    try {
      sessionStorage.setItem("mediq-kuendigung", JSON.stringify({
        zeitpunkt: jetzt.toISOString(), vertrag: zeile("vertrag"), name: zeile("name"), email: zeile("email"),
        art: zeile("art"), grund: zeile("grund"), zum,
      }));
    } catch {}
  };

  return (
    <form name="kuendigung" method="POST" action={action} data-netlify="true" netlify-honeypot="bot-field" onSubmit={merken}
      className="rounded-card border border-line bg-paper-light p-7 shadow-soft sm:p-8">
      <input type="hidden" name="form-name" value="kuendigung" />
      <input type="hidden" name="sprache" value={lang} />
      <input type="hidden" name="bestaetigung" value="" />
      <input type="hidden" name="vorlage" value="" />
      <p className="hidden"><label>{t.honeypot} <input name="bot-field" /></label></p>

      <h2 className="font-display text-2xl font-semibold text-ink">{t.title}</h2>

      <fieldset className="mt-6">
        <legend className="mb-2 block text-sm font-medium text-ink">{t.contract}</legend>
        <div className="grid gap-3">
          <label className={radio}><input type="radio" name="vertrag" value={t.contractCommunity} defaultChecked required className="mt-1 accent-petrol-700" /> {t.contractCommunity}</label>
          <label className={radio}><input type="radio" name="vertrag" value={t.contractApp} className="mt-1 accent-petrol-700" /> {t.contractApp}</label>
        </div>
      </fieldset>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="k-name" className="mb-1.5 block text-sm font-medium text-ink">{t.name}</label>
          <input id="k-name" name="name" type="text" required autoComplete="name" className={input} />
        </div>
        <div>
          <label htmlFor="k-email" className="mb-1.5 block text-sm font-medium text-ink">{t.email}</label>
          <input id="k-email" name="email" type="email" required autoComplete="email" className={input} />
          <p className="mt-1.5 text-xs text-ink-mute">{t.emailHint}</p>
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className="mb-2 block text-sm font-medium text-ink">{t.type}</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className={radio}><input type="radio" name="art" value={t.typeOrdinary} checked={art === "ordentlich"} onChange={() => setArt("ordentlich")} className="mt-1 accent-petrol-700" /> {t.typeOrdinary}</label>
          <label className={radio}><input type="radio" name="art" value={t.typeExtraordinary} checked={art === "ausserordentlich"} onChange={() => setArt("ausserordentlich")} className="mt-1 accent-petrol-700" /> {t.typeExtraordinary}</label>
        </div>
      </fieldset>

      <div className="mt-5">
        <label htmlFor="k-grund" className="mb-1.5 block text-sm font-medium text-ink">{t.reason}</label>
        <textarea id="k-grund" name="grund" rows={3} required={art === "ausserordentlich"} className={input} />
        <p className="mt-1.5 text-xs text-ink-mute">{t.reasonHint}</p>
      </div>

      <fieldset className="mt-6">
        <legend className="mb-2 block text-sm font-medium text-ink">{t.date}</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className={radio}><input type="radio" name="zum" value={t.dateNext} checked={zeit === "naechstmoeglich"} onChange={() => setZeit("naechstmoeglich")} className="mt-1 accent-petrol-700" /> {t.dateNext}</label>
          <label className={radio}><input type="radio" name="zum" value={t.dateCustom} checked={zeit === "datum"} onChange={() => setZeit("datum")} className="mt-1 accent-petrol-700" /> {t.dateCustom}</label>
        </div>
        {/* Immer im HTML, damit Netlify das Feld beim Deploy erkennt; nur sichtbar und Pflicht bei „bestimmtes Datum“ */}
        <div className="mt-3 max-w-xs" hidden={zeit !== "datum"}>
          <label htmlFor="k-datum" className="mb-1.5 block text-sm font-medium text-ink">{t.dateLabel}</label>
          <input id="k-datum" name="datum" type="date" required={zeit === "datum"} className={input} />
        </div>
      </fieldset>

      <button type="submit"
        className="mt-7 inline-flex items-center justify-center rounded-card bg-petrol-700 px-7 py-3.5 text-[15px] font-semibold text-paper-light transition-all duration-200 hover:bg-petrol-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-500 focus-visible:ring-offset-2 focus-visible:ring-offset-paper active:translate-y-px">
        {t.submit}
      </button>
      <p className="mt-4 text-xs leading-relaxed text-ink-mute">{t.note}</p>
    </form>
  );
}
