"use client";
import { useEffect, useState } from "react";

type Daten = { zeitpunkt: string; erklaerung: string; name: string; email: string; bestellt: string; anmerkung: string };
type T = { summary: string; received: string; statement: string; print: string; empty: string; labels: { name: string; email: string; ordered: string; note: string } };

/** Zeigt den abgeschickten Widerruf mit Datum und Uhrzeit (aus sessionStorage), zum Speichern oder Drucken. */
export function WiderrufBestaetigung({ t, locale }: { t: T; locale: string }) {
  const [d, setD] = useState<Daten | null>(null);
  const [fertig, setFertig] = useState(false);
  useEffect(() => {
    try { const s = sessionStorage.getItem("mediq-widerruf"); if (s) setD(JSON.parse(s)); } catch {}
    setFertig(true);
  }, []);
  if (!fertig) return null;
  if (!d) return <p className="text-ink-soft">{t.empty}</p>;
  const zeit = new Date(d.zeitpunkt).toLocaleString(locale, { dateStyle: "long", timeStyle: "short" });
  const zeilen: [string, string][] = [
    [t.received, zeit], [t.statement, d.erklaerung],
    ...(d.bestellt ? [[t.labels.ordered, d.bestellt] as [string, string]] : []),
    ...(d.anmerkung ? [[t.labels.note, d.anmerkung] as [string, string]] : []),
    [t.labels.name, d.name], [t.labels.email, d.email],
  ];
  return (
    <div className="rounded-card border border-line bg-paper-light p-7 shadow-soft sm:p-8">
      <h2 className="font-display text-xl font-semibold text-ink">{t.summary}</h2>
      <dl className="mt-5 grid gap-3">
        {zeilen.map(([k, v]) => (
          <div key={k} className="grid gap-1 border-b border-line pb-3 sm:grid-cols-[14rem_1fr]">
            <dt className="text-sm font-medium text-ink-mute">{k}</dt>
            <dd className="whitespace-pre-line text-ink">{v}</dd>
          </div>
        ))}
      </dl>
      <button type="button" onClick={() => window.print()}
        className="mt-6 inline-flex items-center justify-center rounded-card border border-line-strong px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-petrol-700 print:hidden">
        {t.print}
      </button>
    </div>
  );
}
