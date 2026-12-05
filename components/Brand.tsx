import Link from "next/link";
import { site } from "@/lib/site";

export default function Brand() {
  return (
    <Link href="/" aria-label={`${site.name}, home`} className="inline-flex items-baseline gap-1.5 no-underline">
      <span className="font-serif text-[1.6rem] italic font-light tracking-tight" style={{ color: "var(--ink)" }}>
        {site.name.toLowerCase()}
      </span>
      <span aria-hidden="true" className="size-1.5 rounded-full" style={{ background: "var(--o2)" }} />
    </Link>
  );
}
