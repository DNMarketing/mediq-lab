import { img } from "@/lib/images";
import { fill, localePath, type Locale } from "@/i18n/config";
import { getDict, Rich } from "@/i18n";
import { pageMetadata } from "@/lib/seo";
import { PageIntro } from "@/components/ui/PageIntro";
import { Section } from "@/components/ui/Section";
import { Stagger, StaggerItem } from "@/components/ui/Motion";
import { CTABand } from "@/components/sections/CTABand";
import { spotsLabel } from "./HomeView";
import { Picture } from "@/components/ui/Picture";

type FounderDetails = { year: string; subjects: string[]; labels: { year: string; subjects: string; more: string }; href: string };

function TeamCard({ name, role, file, details, eager }: { name: string; role: string; file: string; details?: FounderDetails; eager?: boolean }) {
  return (
    <figure className="group h-full overflow-hidden rounded-card border border-line bg-paper-light shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-teal-400/40 hover:shadow-lift">
      <div className="relative aspect-[4/5] overflow-hidden bg-paper-sand">
        <Picture
          src={img("team/" + file)}
          alt={`${name}, ${role}, medIQ lab`}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <figcaption className="p-5">
        <p className="font-display text-xl font-semibold text-ink">{name}</p>
        <p className="mt-1 text-sm leading-snug text-ink-soft">{role}</p>
        {details && (
          <>
            {/* Qualifikation aus dem Profil auf /ueber/ (gleiche Quelle, keine doppelten Texte) */}
            <dl className="mt-3 space-y-1 text-sm text-ink-soft">
              <div className="flex gap-2">
                <dt className="shrink-0 font-medium text-ink">{details.labels.year}</dt>
                <dd>{details.year}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="shrink-0 font-medium text-ink">{details.labels.subjects}</dt>
                <dd>{details.subjects.join(", ")}</dd>
              </div>
            </dl>
            <a href={details.href} className="mt-1 inline-flex min-h-11 items-center text-sm font-medium text-copper-600 transition-colors hover:text-copper-500 md:mt-3 md:min-h-0">
              {details.labels.more} →
            </a>
          </>
        )}
      </figcaption>
    </figure>
  );
}

export function teamMeta(lang: Locale) {
  const t = getDict(lang).pageTeam;
  return pageMetadata(lang, "/team", { title: t.title, description: t.description });
}

export function TeamView({ lang }: { lang: Locale }) {
  const d = getDict(lang);
  const t = d.pageTeam;
  return (
    <>
      <PageIntro align="center" eyebrow={t.intro.eyebrow} title={<Rich text={t.intro.title} />} lead={t.intro.lead} />

      {/* Ein Team in einem Raster: Gründerinnen zuerst, dann Coaching und Social Media */}
      <Section tone="paper" className="pt-4 sm:pt-6">
        <Stagger className="mx-auto grid max-w-2xl gap-5 sm:grid-cols-2 lg:max-w-6xl lg:grid-cols-4">
          {t.leads.map((m) => {
            const f = d.pageUeber.founders.find((x) => x.name === m.name);
            const details = f && {
              year: f.year,
              subjects: f.subjects,
              labels: { year: d.pageUeber.labels.year, subjects: d.pageUeber.labels.subjects, more: d.pageUeber.labels.motivation },
              href: localePath(lang, "/ueber"),
            };
            return (
              <StaggerItem key={m.name}>
                <TeamCard {...m} details={details} eager />
              </StaggerItem>
            );
          })}
          {t.team.map((m) => (
            <StaggerItem key={m.name}>
              <TeamCard {...m} />
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <CTABand lang={lang} t={t.cta} note={fill(d.cta.note, d.money)} join={d.common.join} spotsLabel={spotsLabel(lang)} secondaryPath="/methode" />
    </>
  );
}
