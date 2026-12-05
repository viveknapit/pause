import { Suspense } from "react";
import { connection } from "next/server";
import Brand from "@/components/Brand";
import Footer from "@/components/Footer";
import QuoteLoading from "@/components/QuoteLoading";
import QuoteExperience from "@/components/QuoteExperience";
import { defaultTheme } from "@/lib/quote-themes";
import ThemeStage from "@/components/ThemeStage";
import { pickLocalQuote } from "@/lib/local-quotes";

async function Thought() {
  await connection();
  const initial = pickLocalQuote();
  return <QuoteExperience initial={initial} />;
}

function LoadingShell() {
  return (
    <ThemeStage theme={defaultTheme}>
      <header className="flex items-center justify-between px-6 pt-[max(1.5rem,env(safe-area-inset-top))] sm:px-10 sm:pt-8">
        <Brand />
        <span className="h-4 w-28 animate-pulse rounded-full" style={{ background: "var(--hair)" }} aria-hidden="true" />
      </header>
      <main className="flex flex-1 items-center justify-center px-6 py-10 sm:px-12">
        <div className="relative min-h-64 w-full max-w-5xl sm:min-h-80">
          <QuoteLoading active />
        </div>
      </main>
      <div className="flex justify-center px-6 pb-6 sm:pb-10">
        <div className="h-[3.25rem] w-48 animate-pulse rounded-full border" style={{ borderColor: "var(--hair)", background: "color-mix(in srgb, white 55%, transparent)" }} aria-hidden="true" />
      </div>
      <Footer />
    </ThemeStage>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<LoadingShell />}>
      <Thought />
    </Suspense>
  );
}
