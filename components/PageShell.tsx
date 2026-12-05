import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Brand from "@/components/Brand";
import ThemeStage from "@/components/ThemeStage";

export default function PageShell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <ThemeStage theme="wisdom">
      <header className="flex items-center justify-between px-6 pt-[max(1.5rem,env(safe-area-inset-top))] sm:px-10 sm:pt-8">
        <Brand />
        <Link href="/" className="quiet-link inline-flex items-center gap-2 text-sm">
          <ArrowLeft size={16} strokeWidth={1.6} aria-hidden="true" /> Back to the thought
        </Link>
      </header>
      <main className="flex flex-1 items-center justify-center px-6 py-12 sm:px-12">
        <article className="page-in w-full max-w-xl text-center">
          <h1 className="quote-text !max-w-none" style={{ fontSize: "clamp(2.4rem, 1.4rem + 3vw, 4rem)" }}>{title}</h1>
          <div className="mt-8 space-y-5 text-[1.0625rem] leading-relaxed" style={{ color: "var(--muted)" }}>{children}</div>
        </article>
      </main>
      <div className="h-8" />
    </ThemeStage>
  );
}
