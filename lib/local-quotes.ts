import { quotes } from "@/data/quotes";
import type { Quote } from "@/types/quote";

/** Random local quote that avoids recently seen ids (safe on client and server). */
export function pickLocalQuote(seen: string[] = []): Quote {
  const recent = new Set(seen);
  const pool = quotes.filter((q) => !recent.has(q.id));
  const source = pool.length > 0 ? pool : quotes;
  return source[Math.floor(Math.random() * source.length)];
}
