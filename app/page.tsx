import { Suspense } from "react";
import { connection } from "next/server";
import QuoteExperience from "@/components/QuoteExperience";
import { getQuote } from "@/lib/quote-service";
import { defaultTheme } from "@/lib/quote-themes";
import ThemeStage from "@/components/ThemeStage";

async function Thought() {
  await connection(); // opt out of prerendering: a fresh thought on every open or refresh
  const initial = await getQuote();
  return <QuoteExperience initial={initial} />;
}

export default function Home() {
  return (
    <Suspense fallback={<ThemeStage theme={defaultTheme}><div className="flex-1" /></ThemeStage>}>
      <Thought />
    </Suspense>
  );
}
