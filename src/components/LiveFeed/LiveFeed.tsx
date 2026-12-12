import * as React from "react";
import { cn } from "../../utils/cn";

export interface LiveFeedItem {
  id: string;
  kind: "block" | "agent" | "exposure" | "tx";
  text: string;
  meta?: string;
  timestamp?: string;
}

export interface LiveFeedProps {
  items: LiveFeedItem[];
  className?: string;
  maxItems?: number;
}

export function LiveFeed({ items, className, maxItems = 24 }: LiveFeedProps) {
  const visible = React.useMemo(
    () => items.slice(0, Math.max(1, maxItems)),
    [items, maxItems],
  );

  return (
    <ul className={cn("ia-live-feed", className)} aria-label="Live activity">
      {visible.map((item) => (
        <li
          key={item.id}
          className={cn("ia-live-feed-item", `ia-live-feed-item--${item.kind}`)}
          data-kind={item.kind}
        >
          <span
            className={cn("ia-live-feed-mark", `ia-live-feed-mark--${item.kind}`)}
            aria-hidden
          />
          <div className="ia-live-feed-body">
            <span className="ia-live-feed-text">{item.text}</span>
            <span className="ia-live-feed-aside">
              {item.meta ? <span className="ia-live-feed-meta">{item.meta}</span> : null}
              {item.timestamp ? (
                <time className="ia-live-feed-time" dateTime={item.timestamp}>
                  {item.timestamp}
                </time>
              ) : null}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
