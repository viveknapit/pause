"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Brand from "@/components/Brand";
import Footer from "@/components/Footer";
import QuoteAction from "@/components/QuoteAction";
import QuoteDisplay, { type SwapState } from "@/components/QuoteDisplay";
import ThemeStage from "@/components/ThemeStage";
import { pickLocalQuote } from "@/lib/local-quotes";
import type { Quote } from "@/types/quote";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const frame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

async function loadQuote(seen: string[]): Promise<Quote> {
  try {
    const res = await fetch(`/api/quote?seen=${seen.join(",")}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(String(res.status));
    return (await res.json()) as Quote;
  } catch {
    return pickLocalQuote(seen); 
  }
}

const subscribeNever = () => () => {};
const formatToday = () =>
  new Intl.DateTimeFormat(undefined, { weekday: "long", day: "numeric", month: "long" }).format(new Date());

export default function QuoteExperience({ initial }: { initial: Quote }) {
  const [quote, setQuote] = useState(initial);
  const [state, setState] = useState<SwapState>("waiting");
  const today = useSyncExternalStore(subscribeNever, formatToday, () => "");
  const busy = useRef(true);
  const seen = useRef<string[]>([initial.id]);

  useEffect(() => {
    let active = true;

    async function loadInitialQuote() {
      const nextQuote = await loadQuote(seen.current);
      if (!active) return;

      seen.current = [...seen.current, nextQuote.id].slice(-20);
      setQuote(nextQuote);
      setState("entering");
      await frame();
      if (!active) return;

      setState("in");
      busy.current = false;
    }

    void loadInitialQuote();
    return () => {
      active = false;
    };
  }, []);

  const next = useCallback(async () => {
    if (busy.current) return;
    busy.current = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setState("leaving");

    let done = false;
    const request = loadQuote(seen.current).then((q) => ((done = true), q));
    await sleep(reduce ? 0 : 420);
    if (!done) setState("waiting");
    const q = await request;

    seen.current = [...seen.current, q.id].slice(-20);
    setQuote(q);
    setState("entering");
    await frame();
    setState("in");
    busy.current = false;
  }, []);

  // Space/Enter anywhere on the page, but never when a control has focus.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key !== " " && e.key !== "Enter") || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && t !== document.body && t !== document.documentElement) return;
      e.preventDefault();
      next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next]);

  return (
    <ThemeStage theme={quote.theme}>
      <header className="flex items-center justify-between px-6 pt-[max(1.5rem,env(safe-area-inset-top))] sm:px-10 sm:pt-8">
        <Brand />
        <time className="min-h-5 text-sm" style={{ color: "var(--muted)" }}>{today}</time>
      </header>

      <main className="flex flex-1 items-center justify-center px-6 py-10 sm:px-12">
        <QuoteDisplay quote={quote} state={state} />
      </main>

      <div className="flex justify-center px-6 pb-6 sm:pb-10">
        <QuoteAction busy={state !== "in"} onClick={next} />
      </div>
      <Footer />
    </ThemeStage>
  );
}
