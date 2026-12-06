import { IMAGES } from "@/lib/images";
import { fill } from "@/i18n/config";
import type { Dict } from "@/i18n/de";
import { Section, SectionHeading } from "../ui/Section";
import { Reveal } from "../ui/Reveal";
import { MedIcon } from "../ui/MedIcon";
import { EditorialImage } from "../ui/EditorialImage";
import { KaufHinweis } from "../ui/KaufHinweis";
import { PlanCards } from "./PlanCards";
import type { Locale } from "@/i18n/config";

/** Mitgliedschaft, alles inklusive, in zwei Laufzeiten (12 oder 3 Monate) mit je eigenem Stripe-Link. */
export function Pricing({ lang, t, money, plans, hinweis }: { lang: Locale; t: Dict["pageProgramm"]["pricing"]; money: Dict["money"]; plans: Dict["plans"]; hinweis: Dict["kaufHinweis"] }) {
  return (
    <Section id="zugang" tone="light">
      <Reveal>
        <SectionHeading center eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />
      </Reveal>

      <Reveal delay={0.1}>
        <div data-mobilecta="hide" className="relative mx-auto mt-14 max-w-3xl overflow-hidden rounded-card border border-teal-400/30 bg-petrol-900 text-paper-light shadow-glow-teal">
          <div className="glow-teal-bg pointer-events-none absolute inset-x-0 top-0 h-1/2" aria-hidden />
          {/* warmes Community-Bild als edler Kopf */}
          <div className="relative">
            <EditorialImage src={IMAGES.community} alt={t.imgAlt} aspect="aspect-[16/6]" />
            <div className="absolute inset-0 bg-gradient-to-t from-petrol-900 via-petrol-900/55 to-transparent" aria-hidden />
            <span className="absolute right-5 top-5 rounded-full bg-teal-500 px-3 py-1 text-xs font-semibold text-paper-light">{t.badge}</span>
          </div>

          <div className="relative p-8 sm:p-10">
            <div>
              <h3 className="font-display text-2xl font-semibold text-paper-light sm:text-3xl">{t.plan}</h3>
              <p className="mt-2 max-w-md text-sm text-paper/75">{t.blurb}</p>
            </div>

            <p className="mt-6 rounded-card border border-line-onDark bg-petrol-800/50 p-4 text-xs leading-relaxed text-paper/80">{fill(t.compare, money)}</p>

            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {t.included.map((f) => (
                <li key={f} className="flex gap-3 text-sm text-paper/90">
                  <span aria-hidden className="mt-0.5 shrink-0 text-teal-300">
                    <MedIcon name="check" className="h-[18px] w-[18px]" strokeWidth={2} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <PlanCards t={plans} money={money} />
            </div>
            <p className="mt-5 text-center text-xs text-paper/70">{t.ctaNote}</p>
            <KaufHinweis lang={lang} t={hinweis} className="mt-2" />
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.2}>
        <p className="mx-auto mt-8 max-w-2xl text-center text-xs text-ink-mute">{t.note}</p>
      </Reveal>
    </Section>
  );
}
