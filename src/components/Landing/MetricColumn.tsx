import * as React from "react";
import { cn } from "../../utils/cn";
import { TickNumber } from "../../motion/TickNumber";
import { usePrefersReducedMotion } from "../../motion/hooks";

export interface LandingMetric {
  id: string;
  /** Display value when not numeric (e.g. "0x12", "40°"). */
  value?: string;
  /** Numeric value for count-up animation. */
  numeric?: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  label: string;
  note?: string;
  /** Highlight with signal violet. */
  signal?: boolean;
}

export interface MetricColumnProps extends React.HTMLAttributes<HTMLElement> {
  metrics: LandingMetric[];
  /** Count numerals up once on mount when numeric is set. */
  animate?: boolean;
}

/**
 * Swiss Quant metric stack — giant Host Grotesk numerals with mono labels.
 */
export function MetricColumn({
  metrics,
  animate = true,
  className,
  ...props
}: MetricColumnProps) {
  const reduced = usePrefersReducedMotion();
  const [ready, setReady] = React.useState(!animate || reduced);

  React.useEffect(() => {
    if (!animate || reduced) {
      setReady(true);
      return;
    }
    const t = window.setTimeout(() => setReady(true), 80);
    return () => window.clearTimeout(t);
  }, [animate, reduced]);

  return (
    <section className={cn("ia-metric-column", className)} aria-label="Key metrics" {...props}>
      {metrics.map((m) => (
        <div key={m.id} className="ia-metric-column-item">
          <div
            className={cn(
              "ia-metric-column-value",
              m.signal && "ia-metric-column-value--signal",
            )}
          >
            {m.numeric != null ? (
              <TickNumber
                value={ready ? m.numeric : 0}
                decimals={m.decimals ?? 0}
                prefix={m.prefix}
                suffix={m.suffix}
                durationMs={900}
                className="ia-metric-column-tick"
              />
            ) : (
              m.value
            )}
          </div>
          <div className="ia-metric-column-label">{m.label}</div>
          {m.note ? <div className="ia-metric-column-note">{m.note}</div> : null}
        </div>
      ))}
    </section>
  );
}
