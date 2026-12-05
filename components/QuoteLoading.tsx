export default function QuoteLoading({ active }: { active: boolean }) {
  return (
    <div className="skeleton absolute inset-x-0 top-1/2 -translate-y-1/2" data-on={active} aria-hidden="true">
      <i style={{ width: "min(34rem, 80%)" }} />
      <i style={{ width: "min(26rem, 62%)" }} />
      <i style={{ width: "6rem", marginTop: "2rem" }} />
    </div>
  );
}
