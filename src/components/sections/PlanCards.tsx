import { PLAN_URLS } from "@/lib/config";
import { fill } from "@/i18n/config";
import type { Dict } from "@/i18n/de";
import { CTAButton } from "../ui/CTAButton";
import { MedIcon } from "../ui/MedIcon";

/**
 * Die zwei Laufzeiten der Mitgliedschaft (12 Monate zu 29,99 €, 3 Monate zu 34,99 €),
 * je mit eigenem Stripe-Zahlungslink. Für die dunklen Preis-Karten (Start- und Programmseite).
 */
export function PlanCards({ t, money }: { t: Dict["plans"]; money: Dict["money"] }) {
  const plans = [
    { key: "jahr" as const, p: t.jahr, price: money.monthlyYear, total: money.totalYear, highlight: true },
    { key: "flex" as const, p: t.flex, price: money.monthly, total: money.totalFlex, highlight: false },
  ];
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {plans.map(({ key, p, price, total, highlight }) => (
        <div
          key={key}
          className={`relative flex flex-col rounded-card border p-5 pt-6 sm:p-6 ${
            highlight ? "border-copper-400/70 bg-petrol-800/70" : "border-line-onDark bg-petrol-800/30"
          }`}
        >
          {p.badge && (
            <span className="absolute -top-3 left-5 rounded-full bg-copper-500 px-3 py-1 text-xs font-semibold text-petrol-900">
              {p.badge}
            </span>
          )}
          <h4 className="font-display text-xl font-semibold text-paper-light">{p.name}</h4>
          <div className="mt-2 flex items-end gap-1.5">
            <span className="font-display text-4xl font-semibold text-paper-light">{price}</span>
            <span className="mb-1.5 text-sm text-paper/70">{t.per}</span>
          </div>
          <ul className="mt-4 grid gap-2 text-sm text-paper/85">
            {[p.term, t.after, fill(p.total, { total })].map((zeile) => (
              <li key={zeile} className="flex gap-2.5">
                <span aria-hidden className="mt-0.5 shrink-0 text-teal-300">
                  <MedIcon name="check" className="h-4 w-4" strokeWidth={2} />
                </span>
                {zeile}
              </li>
            ))}
          </ul>
          <CTAButton href={PLAN_URLS[key]} variant={highlight ? "onDark" : "onDarkGhost"} size="lg" className="mt-6 w-full">
            {p.cta}
            <MedIcon name="arrowRight" className="h-4 w-4" />
          </CTAButton>
        </div>
      ))}
    </div>
  );
}
