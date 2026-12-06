"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { joinHref } from "@/lib/join";
import { fill, localeHref, type Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/de";

/**
 * medIQ lab Berater – ein leichter, scriptgesteuerter Conversion-Chat (kein
 * Backend/LLM). Qualifiziert den Besucher entlang seiner Pain-Points und führt
 * bei jedem Schritt Richtung Anmeldung (Skool) bzw. zu den passenden Seiten.
 * Texte kommen aus dem Wörterbuch (`chat`), Struktur ist sprachunabhängig.
 */

type T = Dict["chat"];
type CTA = { label: string; href: string; external?: boolean; primary?: boolean };
type Option = { label: string; next: string };
type Node = { bot: string[]; ctas?: CTA[]; options?: Option[] };

function buildTree(lang: Locale, t: T, join: string, money: Dict["money"]): Record<string, Node> {
  const JOIN: CTA = { label: join, href: joinHref(lang), primary: true };
  const page = (p: string) => localeHref(lang, p);
  const lines = (arr: string[]) => arr.map((s) => fill(s, money));
  const o = t.options;
  return {
    start: {
      bot: lines(t.nodes.start),
      options: [
        { label: o.fear, next: "fear" },
        { label: o.method, next: "method" },
        { label: o.cost, next: "cost" },
        { label: o.price, next: "price" },
        { label: o.who, next: "who" },
      ],
    },
    fear: {
      bot: lines(t.nodes.fear),
      ctas: [{ label: t.cta.methode, href: page("/methode") }, JOIN],
      options: [
        { label: o.price, next: "price" },
        { label: o.fit, next: "who" },
      ],
    },
    method: {
      bot: lines(t.nodes.method),
      ctas: [{ label: t.cta.methode2, href: page("/methode") }, JOIN],
      options: [
        { label: o.price, next: "price" },
        { label: o.fit, next: "who" },
      ],
    },
    cost: {
      bot: lines(t.nodes.cost),
      ctas: [{ label: t.cta.programm, href: page("/programm") }, JOIN],
      options: [
        { label: o.priceExact, next: "price" },
        { label: o.fit, next: "who" },
      ],
    },
    price: {
      bot: lines(t.nodes.price),
      ctas: [{ label: t.cta.programm2, href: page("/programm") }, JOIN],
      options: [{ label: o.fit, next: "who" }],
    },
    who: {
      bot: lines(t.nodes.who),
      ctas: [JOIN],
      options: [
        { label: o.contact, next: "contact" },
        { label: o.restart, next: "start" },
      ],
    },
    contact: {
      bot: lines(t.nodes.contact),
      ctas: [{ label: t.cta.kontakt, href: page("/kontakt") }, JOIN],
      options: [{ label: o.restart, next: "start" }],
    },
  };
}

type Msg = { from: "bot" | "user"; lines?: string[]; text?: string; ctas?: CTA[] };

const ChatIcon = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.6-.8L3 21l1.9-5.4A8.38 8.38 0 0 1 4 11.5 8.5 8.5 0 0 1 12.5 3 8.38 8.38 0 0 1 21 11.5Z" />
  </svg>
);
const CloseIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

function CtaButtons({ ctas, onNavigate }: { ctas: CTA[]; onNavigate?: () => void }) {
  return (
    <div className="mt-2 flex flex-col gap-2">
      {ctas.map((c) =>
        c.external ? (
          <a
            key={c.label}
            href={c.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center gap-2 rounded-card px-4 py-2.5 text-sm font-medium transition-colors ${
              c.primary ? "bg-copper-500 text-petrol-900 hover:bg-copper-400" : "border border-line-strong text-ink hover:border-petrol-700 hover:text-petrol-700"
            }`}
          >
            {c.label}
          </a>
        ) : (
          <Link
            key={c.label}
            href={c.href}
            onClick={c.primary ? onNavigate : undefined}
            className={`inline-flex items-center justify-center gap-2 rounded-card px-4 py-2.5 text-sm font-medium transition-colors ${
              c.primary ? "bg-copper-500 text-petrol-900 hover:bg-copper-400" : "border border-line-strong text-ink hover:border-petrol-700 hover:text-petrol-700"
            }`}
          >
            {c.label}
          </Link>
        ),
      )}
    </div>
  );
}

export function MedIQChat({ lang, t, join, money }: { lang: Locale; t: T; join: string; money: Dict["money"] }) {
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [options, setOptions] = useState<Option[]>([]);
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const treeRef = useRef<Record<string, Node> | null>(null);
  if (!treeRef.current) treeRef.current = buildTree(lang, t, join, money);
  const TREE = treeRef.current;

  // Teaser nach kurzer Zeit, nur wenn noch nie geöffnet.
  useEffect(() => {
    let seen = false;
    try {
      seen = localStorage.getItem("mediq_chat_seen") === "1";
    } catch {}
    if (seen) return;
    const id = setTimeout(() => setTeaser(true), 7000);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, typing, options]);

  const goToNode = (key: string) => {
    const n = TREE[key];
    if (!n) return;
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { from: "bot", lines: n.bot, ctas: n.ctas }]);
      setOptions(n.options ?? []);
    }, 550);
  };

  const openChat = () => {
    setOpen(true);
    setTeaser(false);
    try {
      localStorage.setItem("mediq_chat_seen", "1");
    } catch {}
    if (messages.length === 0) goToNode("start");
  };

  const choose = (opt: Option) => {
    setMessages((m) => [...m, { from: "user", text: opt.label }]);
    setOptions([]);
    goToNode(opt.next);
  };

  return (
    <>
      {/* Bubble + Teaser (geschlossen) */}
      {!open && (
        <div className="fixed bottom-24 right-4 z-40 flex flex-col items-end gap-2 md:bottom-6 md:right-6">
          {teaser && (
            <button
              type="button"
              onClick={openChat}
              className="max-w-[15rem] rounded-card border border-line bg-paper-light px-4 py-3 text-left text-sm leading-snug text-ink shadow-lift"
            >
              {t.teaser}
            </button>
          )}
          <button
            type="button"
            onClick={openChat}
            aria-label={t.open}
            className="relative flex h-14 w-14 items-center justify-center rounded-full bg-petrol-700 text-paper-light shadow-lift transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper-500 focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
          >
            <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-petrol-700 bg-teal-400" />
            </span>
            <ChatIcon />
          </button>
        </div>
      )}

      {/* Panel (offen) */}
      {open && (
        <div className="fixed inset-x-3 bottom-3 top-20 z-50 flex flex-col overflow-hidden rounded-card border border-line bg-paper-light shadow-lift sm:inset-x-auto sm:right-6 sm:top-auto sm:h-[560px] sm:w-[380px]">
          {/* Header */}
          <div className="flex items-center gap-3 border-b border-line bg-petrol-900 px-4 py-3 text-paper-light">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-500/20 text-teal-300">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M2 12h3.5l1.5-5 3 10 2-7 1.2 2H22" />
              </svg>
            </span>
            <div className="flex-1">
              <p className="font-display text-base font-semibold leading-none">{t.name}</p>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-paper/70">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-400" /> {t.status}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.close}
              className="flex h-8 w-8 items-center justify-center rounded-full text-paper/80 transition-colors hover:bg-white/10 hover:text-paper-light"
            >
              <CloseIcon />
            </button>
          </div>

          {/* Verlauf */}
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-paper px-4 py-4">
            {messages.map((m, i) =>
              m.from === "bot" ? (
                <div key={i} className="max-w-[85%]">
                  <div className="rounded-card rounded-tl-sm border border-line bg-paper-light px-3.5 py-2.5 text-sm leading-relaxed text-ink shadow-soft">
                    {m.lines?.map((l, j) => (
                      <p key={j} className={j > 0 ? "mt-1.5" : ""}>
                        {l}
                      </p>
                    ))}
                  </div>
                  {m.ctas && <CtaButtons ctas={m.ctas} onNavigate={() => setOpen(false)} />}
                </div>
              ) : (
                <div key={i} className="ml-auto max-w-[85%] rounded-card rounded-tr-sm bg-petrol-700 px-3.5 py-2.5 text-sm leading-relaxed text-paper-light">
                  {m.text}
                </div>
              ),
            )}
            {typing && (
              <div className="flex w-14 items-center gap-1 rounded-card rounded-tl-sm border border-line bg-paper-light px-3.5 py-3 shadow-soft">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-mute [animation-delay:-0.2s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-mute [animation-delay:-0.1s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-mute" />
              </div>
            )}
          </div>

          {/* Quick-Replies + persistenter CTA */}
          <div className="border-t border-line bg-paper-light px-4 py-3">
            {options.length > 0 && (
              <div className="mb-3 flex flex-wrap gap-2">
                {options.map((o) => (
                  <button
                    key={o.label}
                    type="button"
                    onClick={() => choose(o)}
                    className="rounded-full border border-petrol-300 bg-petrol-50 px-3 py-1.5 text-xs font-medium text-petrol-700 transition-colors hover:bg-petrol-700 hover:text-paper-light"
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            )}
            <Link
              href={joinHref(lang)}
              onClick={() => setOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-card bg-copper-500 px-4 py-2.5 text-sm font-semibold text-petrol-900 transition-colors hover:bg-copper-400"
            >
              {join}
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
