import * as React from "react";
import { cn } from "../../utils/cn";
import { Button } from "../Button";
import { MetricColumn, type LandingMetric } from "./MetricColumn";
import { ShellConstructionFigure } from "./ShellConstructionFigure";

export interface LandingHeroQuantProps extends React.HTMLAttributes<HTMLElement> {
  headline?: string;
  subline?: string;
  metrics?: LandingMetric[];
  onScan?: () => void;
  onLaunch?: () => void;
  primaryLabel?: string;
  secondaryLabel?: string;
}

export const DEFAULT_LANDING_METRICS: LandingMetric[] = [
  {
    id: "precompile",
    value: "0x12",
    label: "ML-DSA-44 precompile on Monad",
    note: "spec · fixed",
    signal: true,
  },
  {
    id: "ecdsa",
    numeric: 61,
    suffix: "%",
    label: "Watched EOAs still ECDSA-only",
    note: "(sample) · illustrative, not live mainnet",
  },
  {
    id: "step",
    value: "40°",
    label: "Shell construction sample step",
    note: "geometry rule",
  },
];

/**
 * Swiss Quant hero: copy + CTAs | metric column | construction figure
 * on a strict 12-column off-white grid.
 */
export function LandingHeroQuant({
  headline = "Quantum-safe accounts for Monad.",
  subline = "Hybrid ECDSA + ML-DSA-44 signatures. Scan exposure, then migrate with agent-drafted plans you approve.",
  metrics = DEFAULT_LANDING_METRICS,
  onScan,
  onLaunch,
  primaryLabel = "Scan an address",
  secondaryLabel = "Launch app",
  className,
  ...props
}: LandingHeroQuantProps) {
  return (
    <section className={cn("ia-landing-hero-quant", className)} {...props}>
      <div className="ia-landing-hero-quant-grid">
        <div className="ia-landing-hero-quant-copy">
          <div className="ia-landing-hero-quant-lead">
            <h1>{headline}</h1>
            <p>{subline}</p>
          </div>
          <div className="ia-landing-hero-quant-ctas">
            <Button variant="primary" onClick={onScan}>
              {primaryLabel}
            </Button>
            <Button variant="secondary" onClick={onLaunch}>
              {secondaryLabel}
            </Button>
          </div>
        </div>
        <MetricColumn metrics={metrics} />
        <ShellConstructionFigure className="ia-landing-hero-quant-figure" />
      </div>
    </section>
  );
}
