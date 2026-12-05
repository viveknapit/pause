import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <PageShell title="Say hello.">
      <p>Feedback, a quote you love, or just a kind word: write whenever you like.</p>
      <p>
        <a href={`mailto:${site.contactEmail}`} className="font-serif text-2xl italic underline decoration-1 underline-offset-8" style={{ color: "var(--ink)" }}>
          {site.contactEmail}
        </a>
      </p>
    </PageShell>
  );
}
