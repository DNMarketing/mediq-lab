import Link from "next/link";
import { localeHref, localePath, type Locale } from "@/i18n/config";
import { getDict, Rich } from "@/i18n";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { PageIntro } from "@/components/ui/PageIntro";
import { Section } from "@/components/ui/Section";
import { WiderrufForm } from "@/components/kuendigung/WiderrufForm";
import { WiderrufBestaetigung } from "@/components/kuendigung/WiderrufBestaetigung";

/** Widerrufsbutton: Seite „Vertrag widerrufen“ mit Online-Widerrufsfunktion und Bestätigungsseite. */
export function widerrufenMeta(lang: Locale) {
  const t = getDict(lang).pageWiderrufen;
  return pageMetadata(lang, "/widerrufen", { title: t.title, description: t.description });
}
export function widerrufenDankeMeta(lang: Locale) {
  const t = getDict(lang).pageWiderrufen;
  return pageMetadata(lang, "/widerrufen/danke", { title: t.danke.title, noindex: true });
}

const LOCALE_TAG: Record<string, string> = { de: "de-DE", en: "en-GB", fr: "fr-FR", it: "it-IT" };

export function WiderrufenView({ lang }: { lang: Locale }) {
  const t = getDict(lang).pageWiderrufen;
  return (
    <>
      <PageIntro eyebrow={t.intro.eyebrow} title={<Rich text={t.intro.title} />} lead={t.intro.lead} ekg={false} />
      <div data-mobilecta="hide">
        <Section tone="paper" className="pt-6 sm:pt-8">
          <div className="max-w-3xl">
            <WiderrufForm
              t={t.form}
              m={t.mail}
              lang={lang}
              locale={LOCALE_TAG[lang] ?? "de-DE"}
              action={localePath(lang, "/widerrufen/danke")}
              belehrungHref={localePath(lang, "/widerrufsbelehrung")}
              belehrungUrl={absoluteUrl(lang, "/widerrufsbelehrung")}
            />
          </div>
        </Section>
      </div>
    </>
  );
}

export function WiderrufenDankeView({ lang }: { lang: Locale }) {
  const t = getDict(lang).pageWiderrufen;
  const f = t.form;
  return (
    <>
      <PageIntro eyebrow={t.intro.eyebrow} title={t.danke.title} lead={t.danke.lead} ekg={false} />
      <div data-mobilecta="hide">
        <Section tone="paper" className="pt-6 sm:pt-8">
          <div className="max-w-3xl">
            <WiderrufBestaetigung
              locale={LOCALE_TAG[lang] ?? "de-DE"}
              t={{ summary: t.danke.summary, received: t.danke.received, statement: t.danke.statement, print: t.danke.print, empty: t.danke.empty,
                labels: { name: f.name, email: f.email, ordered: t.mail.ordered, note: t.mail.note } }}
            />
            <p className="mt-8 print:hidden">
              <Link href={localeHref(lang, "/")} className="text-sm font-semibold text-petrol-700 hover:text-copper-600">{t.danke.back}</Link>
            </p>
          </div>
        </Section>
      </div>
    </>
  );
}
