import * as React from "react";
import { cn } from "../utils/cn";
import { usePrefersReducedMotion } from "./hooks";

export interface StreamingTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  text: string;
  /** Characters revealed per tick when streaming. */
  cps?: number;
  streaming?: boolean;
  cursor?: boolean;
}

/** Streams text character-by-character; snaps instantly under reduced motion. */
export function StreamingText({
  text,
  cps = 48,
  streaming = true,
  cursor = true,
  className,
  ...props
}: StreamingTextProps) {
  const reduced = usePrefersReducedMotion();
  const [n, setN] = React.useState(streaming && !reduced ? 0 : text.length);

  React.useEffect(() => {
    if (!streaming || reduced) {
      setN(text.length);
      return;
    }
    setN(0);
    const step = Math.max(1, Math.round(cps / 20));
    const id = window.setInterval(() => {
      setN((prev) => {
        if (prev >= text.length) {
          window.clearInterval(id);
          return text.length;
        }
        return Math.min(text.length, prev + step);
      });
    }, 50);
    return () => window.clearInterval(id);
  }, [text, streaming, reduced, cps]);

  const shown = text.slice(0, n);
  const done = n >= text.length;

  return (
    <span className={cn("ia-streaming-text", className)} {...props}>
      {shown}
      {cursor && streaming && !done ? <span className="ia-streaming-cursor" aria-hidden /> : null}
    </span>
  );
}
