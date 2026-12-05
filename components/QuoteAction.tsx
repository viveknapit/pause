import { ArrowRight } from "lucide-react";

export default function QuoteAction({ busy, onClick }: { busy: boolean; onClick: () => void }) {
  return (
    <button type="button" className="action" onClick={onClick} aria-busy={busy} aria-disabled={busy}>
      Another thought
      <ArrowRight size={18} strokeWidth={1.6} aria-hidden="true" />
    </button>
  );
}
