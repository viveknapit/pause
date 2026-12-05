import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <PageShell title="A moment to pause.">
      <p className="font-serif text-xl italic" style={{ color: "var(--ink)" }}>
        A simple space to pause, reflect, and find a thought worth carrying into your day.
      </p>
      <p>Each visit offers a single quote, set quietly and without distraction. When you are ready, ask for another.</p>
      <p className="text-sm">Quotes courtesy of the <a className="underline underline-offset-4" href="https://zenquotes.io/" target="_blank" rel="noopener noreferrer">ZenQuotes API</a>, alongside a small curated collection.</p>
    </PageShell>
  );
}
