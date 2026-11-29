import { APP_URL } from "@/lib/config";
import { IMAGES } from "@/lib/images";
import type { Dict } from "@/i18n/de";
import { Section, Eyebrow } from "../ui/Section";
import { Reveal } from "../ui/Reveal";
import { Stagger, StaggerItem } from "../ui/Motion";
import { EditorialImage } from "../ui/EditorialImage";
import { MedIcon, type IconName } from "../ui/MedIcon";

/** Icons der vier Formate (Reihenfolge wie im Wörterbuch). */
const FORMAT_ICONS: IconName[] = ["milestone", "play", "community", "structure"];

/**
 * Was in der Mitgliedschaft steckt: die vier Formate aus dem Content-Plan
 * (Workshops, Videoreihen, Live Events, Downloads), plus KI-Lernapp als Extra.
 */
export function Modules({
  t,
  formats,
  appCta,
}: {
  t: Dict["pageProgramm"]["modules"];
  formats: Dict["pageProgramm"]["formats"];
  /** Linktext zur KI-App (app.mediq-lab.de). */
  appCta?: string;
}) {
  return (
    <Section id="module" tone="paper">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Intro + Motive (sticky) */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <Eyebrow>{t.eyebrow}</Eyebrow>
              <h2 className="mt-5 font-display text-[2rem] font-semibold leading-[1.12] tracking-[-0.018em] text-ink sm:text-[2.6rem]">{t.title}</h2>
              <p className="mt-5 text-[1.05rem] leading-relaxed text-ink-soft">{t.lead}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <EditorialImage src={IMAGES.moduleHeart} alt={t.imgHeart} aspect="aspect-[4/3]" className="mt-8 frame" />
            </Reveal>
            <Reveal delay={0.15}>
              <EditorialImage src={IMAGES.moduleMicroscope} alt={t.imgMicroscope} aspect="aspect-[4/3]" className="mt-4 hidden frame lg:block" />
            </Reveal>
          </div>
        </div>

        {/* Die vier Formate mit Inhalten */}
        <div className="lg:col-span-8">
          <Stagger as="ul" className="grid gap-3 sm:grid-cols-2">
            {formats.map((p, i) => (
              <StaggerItem as="li" key={p.title}>
                <div className="group flex h-full flex-col rounded-card border border-line bg-paper-light p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal-400/40 hover:shadow-glow-teal-sm">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-card border border-line bg-paper text-petrol-700 transition-colors group-hover:border-teal-400/40 group-hover:bg-teal-100 group-hover:text-teal-600">
                      <MedIcon name={FORMAT_ICONS[i]} className="h-6 w-6" />
                    </span>
                    <span className="step-num font-display text-sm text-ink-mute">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-ink">{p.title}</h3>
                  <span className="mt-1 text-xs uppercase tracking-[0.16em] text-teal-600">{p.sub}</span>
                  <ul className="mt-4 space-y-2">
                    {p.items.map((it) => (
                      <li key={it} className="flex gap-2.5 text-sm leading-snug text-ink-soft">
                        <span aria-hidden className="mt-0.5 shrink-0 text-teal-600">
                          <MedIcon name="check" className="h-4 w-4" strokeWidth={2} />
                        </span>
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          {/* KI-Lernapp als Extra */}
          <Reveal delay={0.1}>
            <div className="mt-3 flex gap-4 rounded-card border border-teal-400/30 bg-teal-100/40 p-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-card bg-teal-100 text-teal-600">
                <MedIcon name="repeat" className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold text-ink">{t.appTitle}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{t.appBody}</p>
                {appCta && (
                  <a
                    href={APP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-petrol-700 transition-colors hover:text-copper-600 sm:mt-3 sm:min-h-0"
                  >
                    {appCta}
                    <MedIcon name="arrowRight" className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-ink-mute">{t.note}</p>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
