import Link from "next/link";
import { site } from "@/lib/site";

export default function Brand() {
  return (
    <Link href="/" aria-label={`${site.name}, home`} className="group inline-flex items-baseline gap-2 no-underline">
      <span className="font-serif text-[1.65rem] italic font-normal tracking-[-0.05em] transition-opacity duration-300 group-hover:opacity-80" style={{ color: "var(--ink)" }}>
        {site.name.toLowerCase()}
      </span>
      <span
        aria-hidden="true"
        className="mb-[0.12em] size-2 rounded-full transition-transform duration-300 group-hover:scale-125"
        style={{
          background: "var(--o2)",
          boxShadow: "0 0 0 3px color-mix(in srgb, var(--o2) 14%, transparent)",
        }}
      />
    </Link>
  );
}
