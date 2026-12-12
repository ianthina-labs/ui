import * as React from "react";
import { cn } from "../utils/cn";
import { usePrefersReducedMotion } from "./hooks";

export interface TickNumberProps extends React.HTMLAttributes<HTMLSpanElement> {
  value: number;
  durationMs?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  format?: (n: number) => string;
}

/** Animates numeric changes with a short ease-out ticker. */
export function TickNumber({
  value,
  durationMs = 420,
  decimals = 0,
  prefix = "",
  suffix = "",
  format,
  className,
  ...props
}: TickNumberProps) {
  const reduced = usePrefersReducedMotion();
  const [display, setDisplay] = React.useState(value);
  const fromRef = React.useRef(value);

  React.useEffect(() => {
    if (reduced) {
      setDisplay(value);
      fromRef.current = value;
      return;
    }
    const from = fromRef.current;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(from + (value - from) * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
      else fromRef.current = value;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, durationMs, reduced]);

  const label = format
    ? format(display)
    : `${prefix}${display.toFixed(decimals)}${suffix}`;

  return (
    <span className={cn("ia-tick-number ia-mono", className)} {...props}>
      {label}
    </span>
  );
}
