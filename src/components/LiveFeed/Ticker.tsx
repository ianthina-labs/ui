import { cn } from "../../utils/cn";

export interface TickerProps {
  items: { id: string; label: string; value: string }[];
  className?: string;
  speed?: "slow" | "normal" | "fast";
}

export function Ticker({ items, className, speed = "normal" }: TickerProps) {
  const track = items.map((item) => (
    <span key={item.id} className="ia-ticker-item">
      <span className="ia-ticker-label">{item.label}</span>
      <span className="ia-ticker-value">{item.value}</span>
    </span>
  ));

  return (
    <div
      className={cn("ia-ticker", `ia-ticker--${speed}`, className)}
      role="marquee"
      aria-label="Market ticker"
    >
      <div className="ia-ticker-viewport">
        <div className="ia-ticker-track">
          {track}
          <span className="ia-ticker-dup" aria-hidden>
            {track}
          </span>
        </div>
      </div>
    </div>
  );
}
