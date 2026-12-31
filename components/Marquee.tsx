const ITEMS = [
  "Clear Offer",
  "Short Videos",
  "Video Ads",
  "Pages That Sell",
  "Fast Follow-Up",
];

function Row() {
  return (
    <span className="flex items-center gap-14">
      {ITEMS.map((item) => (
        <span key={item} className="flex items-center gap-14">
          {item}
          <b className="text-[var(--color-accent)]">◆</b>
        </span>
      ))}
    </span>
  );
}

export default function Marquee() {
  return (
    <div className="mt-0 overflow-hidden border-y border-[var(--color-border)] py-[22px]">
      <div className="animate-marquee flex gap-14 whitespace-nowrap font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--color-muted)]">
        <Row />
        <Row />
      </div>
    </div>
  );
}
