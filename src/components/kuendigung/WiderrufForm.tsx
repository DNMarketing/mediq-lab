"use client";

/**
 * Widerrufsbutton (Online-Widerrufsfunktion, Pflicht seit 19.06.2026): eigenes Netlify-Formular „widerruf“.
 * Aufbau wie das Kündigungsformular: Vor dem Absenden entsteht der fertige Text der Eingangsbestätigung
 * (Inhalt der Erklärung, Datum und Uhrzeit des Eingangs), den Zapier unverändert an die Person schickt.
 * Die Angaben liegen zusätzlich in sessionStorage für die Bestätigungsseite.
 */
type T = {
  title: string; honeypot: string; contract: string; contractCommunity: string; contractLernplan: string; contractApp: string;
  name: string; email: string; emailHint: string; ordered: string; note: string; noteHint: string;
  submit: string; after: string; info: string; infoLink: string;
};
type Mail = {
  hello: string; intro: string; received: string; statement: string; statementText: string; ordered: string; note: string;
  name: string; email: string; next: string; questions: string; regards: string; team: string; company: string;
};

const input =
  "w-full rounded-card border border-line-strong bg-paper-light px-4 py-3 text-ink placeholder:text-ink-mute transition-colors focus:border-petrol-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-500 focus-visible:ring-offset-2 focus-visible:ring-offset-paper";
const radio = "flex cursor-pointer items-start gap-3 rounded-card border border-line-strong bg-paper-light px-4 py-3 text-ink has-[:checked]:border-petrol-700 has-[:checked]:bg-petrol-50";

export function WiderrufForm({ t, m, lang, locale, action, belehrungHref, belehrungUrl }: {
  t: T; m: Mail; lang: string; locale: string; action: string;
  /** Link zur Widerrufsbelehrung auf der Seite */
  belehrungHref: string;
  /** Vollständige Adresse der Widerrufsbelehrung für die E-Mail */
  belehrungUrl: string;
}) {
  const merken = (e: React.FormEvent<HTMLFormElement>) => {
    const form = e.currentTarget;
    const d = new FormData(form);
    const zeile = (k: string) => String(d.get(k) || "").trim();
    const jetzt = new Date();
    const eingang = jetzt.toLocaleString(locale, { dateStyle: "long", timeStyle: "short", timeZone: "Europe/Berlin" });
    const bestellt = zeile("bestellt") ? new Date(zeile("bestellt") + "T12:00:00").toLocaleDateString(locale, { dateStyle: "long" }) : "";
    const erklaerung = `${m.statementText}: ${zeile("vertrag")}`;
    const text = [
      `${m.hello} ${zeile("name")},`, "", m.intro, "",
      `${m.received}: ${eingang}`, `${m.statement}: ${erklaerung}`,
      ...(bestellt ? [`${m.ordered}: ${bestellt}`] : []), ...(zeile("anmerkung") ? [`${m.note}: ${zeile("anmerkung")}`] : []),
      `${m.name}: ${zeile("name")}`, `${m.email}: ${zeile("email")}`,
      "", `${m.next} ${belehrungUrl}`, "", m.questions, "", m.regards, m.team, "", m.company,
    ].join("\n");
    const feld = form.querySelector<HTMLInputElement>('input[name="bestaetigung"]');
    if (feld) feld.value = text;
    try {
      sessionStorage.setItem("mediq-widerruf", JSON.stringify({
        zeitpunkt: jetzt.toISOString(), erklaerung, vertrag: zeile("vertrag"), name: zeile("name"), email: zeile("email"),
        bestellt, anmerkung: zeile("anmerkung"),
      }));
    } catch {}
  };

  return (
    <form name="widerruf" method="POST" action={action} data-netlify="true" netlify-honeypot="bot-field" onSubmit={merken}
      className="rounded-card border border-line bg-paper-light p-7 shadow-soft sm:p-8">
      <input type="hidden" name="form-name" value="widerruf" />
      <input type="hidden" name="sprache" value={lang} />
      <input type="hidden" name="bestaetigung" value="" />
      <p className="hidden"><label>{t.honeypot} <input name="bot-field" /></label></p>

      <h2 className="font-display text-2xl font-semibold text-ink">{t.title}</h2>

      <fieldset className="mt-6">
        <legend className="mb-2 block text-sm font-medium text-ink">{t.contract}</legend>
        <div className="grid gap-3">
          <label className={radio}><input type="radio" name="vertrag" value={t.contractCommunity} defaultChecked required className="mt-1 accent-petrol-700" /> {t.contractCommunity}</label>
          <label className={radio}><input type="radio" name="vertrag" value={t.contractLernplan} className="mt-1 accent-petrol-700" /> {t.contractLernplan}</label>
          <label className={radio}><input type="radio" name="vertrag" value={t.contractApp} className="mt-1 accent-petrol-700" /> {t.contractApp}</label>
        </div>
      </fieldset>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="w-name" className="mb-1.5 block text-sm font-medium text-ink">{t.name}</label>
          <input id="w-name" name="name" type="text" required autoComplete="name" className={input} />
        </div>
        <div>
          <label htmlFor="w-email" className="mb-1.5 block text-sm font-medium text-ink">{t.email}</label>
          <input id="w-email" name="email" type="email" required autoComplete="email" className={input} />
          <p className="mt-1.5 text-xs text-ink-mute">{t.emailHint}</p>
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="w-bestellt" className="mb-1.5 block text-sm font-medium text-ink">{t.ordered}</label>
          <input id="w-bestellt" name="bestellt" type="date" className={input} />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="w-anmerkung" className="mb-1.5 block text-sm font-medium text-ink">{t.note}</label>
        <textarea id="w-anmerkung" name="anmerkung" rows={3} className={input} />
        <p className="mt-1.5 text-xs text-ink-mute">{t.noteHint}</p>
      </div>

      <button type="submit"
        className="mt-7 inline-flex items-center justify-center rounded-card bg-petrol-700 px-7 py-3.5 text-[15px] font-semibold text-paper-light transition-all duration-200 hover:bg-petrol-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-500 focus-visible:ring-offset-2 focus-visible:ring-offset-paper active:translate-y-px">
        {t.submit}
      </button>
      <p className="mt-4 text-xs leading-relaxed text-ink-mute">{t.after}</p>
      <p className="mt-2 text-xs leading-relaxed text-ink-mute">
        {t.info}{" "}
        <a href={belehrungHref} className="font-medium text-petrol-700 underline underline-offset-2 hover:text-copper-600">{t.infoLink}</a>.
      </p>
    </form>
  );
}
