import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Compass, Leaf, Sparkles, Star } from "lucide-react";
import Brand from "@/components/Brand";
import Footer from "@/components/Footer";
import ThemeStage from "@/components/ThemeStage";

export const metadata: Metadata = {
  title: "About",
  description: "A little about Pause, a quiet space for thoughtful words and fresh perspective.",
};

const features = [
  {
    icon: Sparkles,
    title: "One thought at a time",
    description: "A single quote takes the stage, with nothing competing for your attention.",
  },
  {
    icon: Compass,
    title: "A fresh perspective",
    description: "Explore thoughts on courage, focus, joy, and the many turns in between.",
  },
  {
    icon: Leaf,
    title: "A softer kind of pause",
    description: "A calm, uncluttered place to take a breath and carry something with you.",
  },
];

export default function About() {
  return (
    <ThemeStage theme="discipline">
      <header className="flex items-center justify-between px-6 pt-[max(1.5rem,env(safe-area-inset-top))] sm:px-10 sm:pt-8">
        <Brand />
        <Link href="/" className="quiet-link inline-flex items-center gap-2 text-sm">
          Back to the thought <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
        </Link>
      </header>

      <main className="flex flex-1 items-center px-6 py-10 sm:px-10 sm:py-14">
        <div className="page-in mx-auto w-full max-w-6xl">
          <section className="space-y-5">
            <div
              className="rounded-[2rem] border p-7 shadow-[0_24px_80px_-48px_rgba(48,56,45,0.28)] backdrop-blur-md sm:p-11 lg:p-14"
              style={{ borderColor: "var(--hair)", background: "color-mix(in srgb, white 68%, transparent)" }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium tracking-wide" style={{ borderColor: "var(--hair)", color: "var(--muted)" }}>
                <Leaf size={14} aria-hidden="true" /> A little space to reset
              </span>
              <h1 className="mt-7 max-w-3xl font-serif text-[clamp(2.8rem,6.6vw,5.6rem)] font-normal leading-[.98] tracking-[-.045em]" style={{ color: "var(--ink)" }}>
                Make room for a thought worth <span className="quote-highlight">keeping.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed sm:text-lg" style={{ color: "var(--muted)" }}>
                Pause is a simple place to slow down, find a fresh perspective, and take one good thought with you into the day.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  className="action"
                  href="https://github.com/viveknapit/pause"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ background: "var(--ink)", borderColor: "transparent", color: "white" }}
                >
                  <svg viewBox="0 0 24 24" className="size-[18px] fill-current" aria-hidden="true">
                    <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.68-3.75-1.32-3.75-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.61 1.21 3.25.92.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.5 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.06 1.14a10.7 10.7 0 0 1 5.57 0c2.13-1.44 3.06-1.14 3.06-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.27-2.61 5.22-5.1 5.49.4.35.76 1.02.76 2.06v3.07c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                  </svg>
                  <Star size={16} fill="currentColor" aria-hidden="true" style={{ color: "var(--amber)" }} />
                  Star on GitHub <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <Link href="/" className="quiet-link inline-flex items-center gap-2 text-sm font-medium">
                  Find today&apos;s thought <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
              <div className="mt-10 flex flex-wrap gap-x-5 gap-y-2 border-t pt-5 text-xs tracking-wide" style={{ borderColor: "var(--hair)", color: "var(--muted)" }}>
                <span>Thoughtful words</span><span aria-hidden="true">·</span>
                <span>Quiet design</span><span aria-hidden="true">·</span>
                <span>Room to reflect</span>
              </div>
            </div>

          </section>

          <section className="mt-5 grid gap-4 sm:grid-cols-3" aria-label="What Pause offers">
            {features.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="rounded-3xl border p-6 backdrop-blur-sm"
                style={{ borderColor: "var(--hair)", background: "color-mix(in srgb, white 42%, transparent)" }}
              >
                <span className="mb-5 inline-flex size-11 items-center justify-center rounded-2xl" style={{ background: "color-mix(in srgb, var(--o2) 20%, white)", color: "var(--ink)" }}>
                  <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <h2 className="font-serif text-xl" style={{ color: "var(--ink)" }}>{title}</h2>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{description}</p>
              </article>
            ))}
          </section>

          <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t pt-5 text-sm sm:flex-row" style={{ borderColor: "var(--hair)", color: "var(--muted)" }}>
            <p>
              Developed by{" "}
              <a className="quiet-link inline-flex items-center gap-1 font-medium" href="https://www.linkedin.com/in/viveknapit/" target="_blank" rel="noopener noreferrer">
                Vivek Napit
                <svg viewBox="0 0 24 24" className="size-3.5 fill-current" aria-hidden="true">
                  <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.23 0Z" />
                </svg>
              </a>
            </p>
            <p className="text-xs">
              Quotes courtesy of the{" "}
              <a className="underline underline-offset-4" href="https://zenquotes.io/" target="_blank" rel="noopener noreferrer">ZenQuotes API</a>{" "}
              and a small curated collection.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </ThemeStage>
  );
}
