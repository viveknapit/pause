import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import Brand from "@/components/Brand";
import Footer from "@/components/Footer";
import ThemeStage from "@/components/ThemeStage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Vivek about Pause.",
};

export default function Contact() {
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
          <section
            className="rounded-[2rem] border p-7 shadow-[0_24px_80px_-48px_rgba(48,56,45,0.28)] backdrop-blur-md sm:p-11 lg:p-14"
            style={{ borderColor: "var(--hair)", background: "color-mix(in srgb, white 68%, transparent)" }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium tracking-wide" style={{ borderColor: "var(--hair)", color: "var(--muted)" }}>
              <MessageCircle size={14} aria-hidden="true" /> A thoughtful hello
            </span>
            <h1 className="mt-7 max-w-3xl font-serif text-[clamp(2.8rem,6.6vw,5.6rem)] font-normal leading-[.98] tracking-[-.045em]" style={{ color: "var(--ink)" }}>
              Let&apos;s make a <span className="quote-highlight">connection.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed sm:text-lg" style={{ color: "var(--muted)" }}>
              Have a thought to share, feedback for Pause, or just want to say hello? Pick whichever channel feels right.
            </p>
          </section>

          <section className="mt-5 grid gap-4 md:grid-cols-3" aria-label="Contact options">
            <a
              className="group rounded-3xl border p-6 transition-transform hover:-translate-y-1"
              href={`mailto:${site.contactEmail}`}
              style={{ borderColor: "var(--hair)", background: "color-mix(in srgb, white 52%, transparent)" }}
            >
              <span className="mb-5 inline-flex size-11 items-center justify-center rounded-2xl" style={{ background: "color-mix(in srgb, var(--o2) 20%, white)", color: "var(--ink)" }}>
                <Mail size={20} strokeWidth={1.7} aria-hidden="true" />
              </span>
              <span className="flex items-center justify-between gap-3">
                <span>
                  <span className="block font-serif text-xl" style={{ color: "var(--ink)" }}>Email</span>
                  <span className="mt-2 block break-all text-xs leading-relaxed" style={{ color: "var(--muted)" }}>{site.contactEmail}</span>
                </span>
                <ArrowUpRight className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" size={18} aria-hidden="true" style={{ color: "var(--muted)" }} />
              </span>
            </a>

            <a
              className="group rounded-3xl border p-6 transition-transform hover:-translate-y-1"
              href="https://www.linkedin.com/in/viveknapit/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ borderColor: "var(--hair)", background: "color-mix(in srgb, white 52%, transparent)" }}
            >
              <span className="mb-5 inline-flex size-11 items-center justify-center rounded-2xl" style={{ background: "color-mix(in srgb, var(--o2) 20%, white)", color: "var(--ink)" }}>
                <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
                  <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.23 0Z" />
                </svg>
              </span>
              <span className="flex items-center justify-between gap-3">
                <span>
                  <span className="block font-serif text-xl" style={{ color: "var(--ink)" }}>LinkedIn</span>
                  <span className="mt-2 block text-sm" style={{ color: "var(--muted)" }}>Connect professionally</span>
                </span>
                <ArrowUpRight className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" size={18} aria-hidden="true" style={{ color: "var(--muted)" }} />
              </span>
            </a>

            <div className="rounded-3xl border p-6" style={{ borderColor: "var(--hair)", background: "color-mix(in srgb, white 52%, transparent)" }}>
              <span className="mb-5 inline-flex size-11 items-center justify-center rounded-2xl" style={{ background: "color-mix(in srgb, var(--o2) 20%, white)", color: "var(--ink)" }}>
                <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-current" strokeWidth="1.7" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
                </svg>
              </span>
              <span className="flex items-center justify-between gap-3">
                <span>
                  <span className="block font-serif text-xl" style={{ color: "var(--ink)" }}>Instagram</span>
                  <span className="mt-2 block text-sm" style={{ color: "var(--muted)" }}>Coming soon</span>
                </span>
              </span>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </ThemeStage>
  );
}
