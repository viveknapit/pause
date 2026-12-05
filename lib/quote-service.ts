import { pickLocalQuote } from "@/lib/local-quotes";
import { hashString, inferTheme, themes } from "@/lib/quote-themes";
import type { Quote } from "@/types/quote";

const ZEN_URL = "https://zenquotes.io/api/random";
const ZEN_TIMEOUT_MS = 2500;

interface ZenItem {
  q?: string;
  a?: string;
}

async function fetchZenQuote(seen: Set<string>): Promise<Quote | null> {
  // At most two attempts: ZenQuotes rate-limits free usage.
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(ZEN_URL, {
        cache: "no-store",
        signal: AbortSignal.timeout(ZEN_TIMEOUT_MS),
      });
      if (!res.ok) return null;
      const [item] = (await res.json()) as ZenItem[];
      const text = item?.q?.trim();
      const author = item?.a?.trim();
      // On rate limit, ZenQuotes returns a "quote" authored by itself.
      if (!text || !author || author.toLowerCase().includes("zenquotes")) return null;
      const id = `z${hashString(text).toString(36)}`;
      if (seen.has(id)) continue;
      const theme = inferTheme(text);
      return { id, text, author, category: themes[theme].label, theme, source: "zenquotes" };
    } catch {
      return null;
    }
  }
  return null;
}

/** ZenQuotes first; the local collection keeps the app working when it fails. */
export async function getQuote(seen: string[] = []): Promise<Quote> {
  const zen = await fetchZenQuote(new Set(seen));
  return zen ?? pickLocalQuote(seen);
}
