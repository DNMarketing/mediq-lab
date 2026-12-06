import { calLinks } from "@/lib/config";
import { fill, localeHref, type Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/de";
import { Section, SectionHeading } from "../ui/Section";
import { Reveal } from "../ui/Reveal";
import { MedIcon } from "../ui/MedIcon";
import { KaufHinweis } from "../ui/KaufHinweis";
import { PlanCards } from "../sections/PlanCards";
import Link from "next/link";

/** Kompakte Angebots-Section auf der Startseite: Mitgliedschaft im Monat, optional Lernplan. */
export function OfferTeaser({ lang, t, money, plans, hinweis }: { lang: Locale; t: Dict["offer"]; money: Dict["money"]; plans: Dict["plans"]; hinweis: Dict["kaufHinweis"] }) {
  return (
    <Section tone="sand">
      <Reveal>
        <SectionHeading center eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />
      </Reveal>

      <Reveal delay={0.1}>
        <div data-mobilecta="hide" className="relative mx-auto mt-12 max-w-3xl overflow-hidden rounded-card border border-teal-400/30 bg-petrol-900 p-6 text-paper-light shadow-glow-teal sm:p-9">
          <div className="glow-teal-bg pointer-events-none absolute inset-x-0 top-0 h-1/2" aria-hidden />

          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <h3 className="font-display text-2xl font-semibold">{t.plan}</h3>
                <span className="rounded-full bg-teal-500 px-3 py-1 text-xs font-semibold text-paper-light">{t.badge}</span>
              </div>
              <p className="mt-2 text-sm text-paper/75">{t.blurb}</p>
            </div>
          </div>

          <ul className="relative mt-7 grid gap-2.5 border-t border-line-onDark pt-7 sm:grid-cols-2">
            {t.included.map((f) => (
              <li key={f} className="flex gap-3 text-sm text-paper/90">
                <span aria-hidden className="mt-0.5 shrink-0 text-teal-300">
                  <MedIcon name="check" className="h-[17px] w-[17px]" strokeWidth={2} />
                </span>
                {f}
              </li>
            ))}
          </ul>

          <div className="relative mt-10">
            <PlanCards t={plans} money={money} />
          </div>
          <p className="relative mt-5 text-center">
            <Link href={localeHref(lang, "/programm")} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-paper/85 underline decoration-copper-300/60 underline-offset-4 transition-colors hover:text-copper-300 sm:min-h-0">
              {t.details}
              <MedIcon name="arrowRight" className="h-3.5 w-3.5" />
            </Link>
          </p>
          <p className="relative mt-4 text-center text-xs text-paper/60">{t.note}</p>
          <KaufHinweis lang={lang} t={hinweis} className="relative mt-2" />
        </div>
      </Reveal>

      <Reveal delay={0.15}>
        <p className="mx-auto mt-6 flex max-w-3xl flex-col items-center justify-center gap-x-3 gap-y-1 text-center text-sm text-ink-soft sm:flex-row">
          <span>{fill(t.extra, money)}</span>
          <a
            href={calLinks(lang).lernplan}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 font-medium text-petrol-700 underline sm:min-h-0 decoration-copper-500/50 underline-offset-4 transition-colors hover:text-copper-600"
          >
            {t.extraCta}
            <MedIcon name="arrowRight" className="h-3.5 w-3.5" />
          </a>
        </p>
      </Reveal>
    </Section>
  );
}
