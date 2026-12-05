import Link from "next/link";

export default function Footer() {
  return (
    <footer className="flex items-center justify-center gap-6 px-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 text-sm">
      <Link href="/about" className="quiet-link">About</Link>
      <Link href="/contact" className="quiet-link">Contact</Link>
    </footer>
  );
}
