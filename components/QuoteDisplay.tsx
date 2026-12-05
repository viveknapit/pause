import QuoteLoading from "@/components/QuoteLoading";
import { themes } from "@/lib/quote-themes";
import type { Quote } from "@/types/quote";

export type SwapState = "in" | "leaving" | "waiting" | "entering";

function getHighlightRange(text: string, theme: Quote["theme"]) {
  let bestMatch: { start: number; end: number; keywordLength: number } | undefined;

  for (const keyword of themes[theme].keywords) {
    const match = new RegExp(`\\b${keyword}\\w*`, "i").exec(text);
    if (match && (!bestMatch || keyword.length > bestMatch.keywordLength)) {
      bestMatch = {
        start: match.index,
        end: match.index + match[0].length,
        keywordLength: keyword.length,
      };
    }
  }

  if (bestMatch) return bestMatch;

  const stopWords = new Set(["about", "after", "also", "been", "from", "have", "into", "that", "their", "there", "they", "this", "what", "when", "with", "your"]);
  const center = text.length / 2;
  const words = [...text.matchAll(/\b[\w'-]+\b/g)]
    .filter(([word]) => word.length > 3 && !stopWords.has(word.toLowerCase()))
    .sort((a, b) => b[0].length - a[0].length || Math.abs(a.index! - center) - Math.abs(b.index! - center));
  const fallback = words[0];

  return fallback ? { start: fallback.index!, end: fallback.index! + fallback[0].length } : undefined;
}

export default function QuoteDisplay({ quote, state }: { quote: Quote; state: SwapState }) {
  const long = quote.text.length > 150;
  const highlight = getHighlightRange(quote.text, quote.theme);
  return (
    <div className="relative w-full max-w-5xl text-center" aria-live="polite" aria-atomic="true">
      <QuoteLoading active={state === "waiting"} />
      <figure className="swap m-0 flex flex-col items-center" data-state={state}>
        <span className="quote-mark" aria-hidden="true">“</span>
        <blockquote className="m-0">
          <p className="quote-text" data-long={long}>
            {highlight ? (
              <>
                {quote.text.slice(0, highlight.start)}
                <span className="quote-highlight">{quote.text.slice(highlight.start, highlight.end)}</span>
                {quote.text.slice(highlight.end)}
              </>
            ) : quote.text}
          </p>
        </blockquote>
        <figcaption className="swap-late swap mt-8 flex flex-col items-center gap-3 sm:mt-10" data-state={state}>
          <span className="quote-author">— {quote.author}</span>
          <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[0.8rem]" style={{ borderColor: "var(--hair)", color: "var(--muted)" }}>
            <span aria-hidden="true" className="size-1.5 rounded-full" style={{ background: "var(--o2)" }} />
            {quote.category}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
