import Link from "next/link";
import { localeHref, type Locale } from "@/i18n/config";
import { getDict, Rich } from "@/i18n";
import { pageMetadata } from "@/lib/seo";
import { PageIntro } from "@/components/ui/PageIntro";
import { Section } from "@/components/ui/Section";
import { KuendigungForm } from "@/components/kuendigung/KuendigungForm";
import { KuendigungBestaetigung } from "@/components/kuendigung/KuendigungBestaetigung";

/** Kündigungsbutton nach § 312k BGB: Seite „Verträge hier kündigen“ und Bestätigungsseite. */
export function kuendigenMeta(lang: Locale) {
  const t = getDict(lang).pageKuendigen;
  return pageMetadata(lang, "/kuendigen", { title: t.title, description: t.description });
}
export function kuendigenDankeMeta(lang: Locale) {
  const t = getDict(lang).pageKuendigen;
  return pageMetadata(lang, "/kuendigen/danke", { title: t.danke.title, noindex: true });
}

const LOCALE_TAG: Record<string, string> = { de: "de-DE", en: "en-GB", fr: "fr-FR", it: "it-IT" };

export function KuendigenView({ lang }: { lang: Locale }) {
  const t = getDict(lang).pageKuendigen;
  return (
    <>
      <PageIntro eyebrow={t.intro.eyebrow} title={<Rich text={t.intro.title} />} lead={t.intro.lead} ekg={false} />
      <div data-mobilecta="hide">
        <Section tone="paper" className="pt-6 sm:pt-8">
          <div className="max-w-3xl">
            <KuendigungForm t={t.form} m={t.mail} lang={lang} locale={LOCALE_TAG[lang] ?? "de-DE"} action={`${localeHref(lang, "/kuendigen/danke")}/`.replace(/\/\/$/, "/")} />
          </div>
        </Section>
      </div>
    </>
  );
}

export function KuendigenDankeView({ lang }: { lang: Locale }) {
  const t = getDict(lang).pageKuendigen;
  const f = t.form;
  return (
    <>
      <PageIntro eyebrow={t.intro.eyebrow} title={t.danke.title} lead={t.danke.lead} ekg={false} />
      <div data-mobilecta="hide">
        <Section tone="paper" className="pt-6 sm:pt-8">
          <div className="max-w-3xl">
            <KuendigungBestaetigung
              locale={LOCALE_TAG[lang] ?? "de-DE"}
              t={{ summary: t.danke.summary, received: t.danke.received, print: t.danke.print, empty: t.danke.empty,
                labels: { contract: f.contract, name: f.name, email: f.email, type: f.type, reason: f.reason, date: f.date } }}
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
