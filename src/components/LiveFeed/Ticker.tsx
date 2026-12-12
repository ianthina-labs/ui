import { cn } from "../../utils/cn";

export interface TickerProps {
  items: { id: string; label: string; value: string }[];
  className?: string;
  speed?: "slow" | "normal" | "fast";
}

function TickerItems({ items, prefix }: { items: TickerProps["items"]; prefix: string }) {
  return (
    <>
      {items.map((item) => (
        <span key={`${prefix}-${item.id}`} className="ia-ticker-item">
          <span className="ia-ticker-label">{item.label}</span>
          <span className="ia-ticker-value">{item.value}</span>
        </span>
      ))}
    </>
  );
}

export function Ticker({ items, className, speed = "normal" }: TickerProps) {
  return (
    <div
      className={cn("ia-ticker", `ia-ticker--${speed}`, className)}
      role="marquee"
      aria-label="Market ticker"
    >
      <div className="ia-ticker-viewport">
        <div className="ia-ticker-track">
          <TickerItems items={items} prefix="a" />
          <span className="ia-ticker-dup" aria-hidden>
            <TickerItems items={items} prefix="b" />
          </span>
        </div>
      </div>
    </div>
  );
}
