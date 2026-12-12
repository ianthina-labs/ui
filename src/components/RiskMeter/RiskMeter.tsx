import * as React from "react";
import { cn } from "../../utils/cn";

export interface RiskMeterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 0–100 quantum exposure score */
  score: number;
  label?: string;
  showValue?: boolean;
}

function band(score: number): "low" | "moderate" | "high" | "critical" {
  if (score < 25) return "low";
  if (score < 50) return "moderate";
  if (score < 75) return "high";
  return "critical";
}

export function RiskMeter({
  score,
  label = "Quantum exposure",
  showValue = true,
  className,
  ...props
}: RiskMeterProps) {
  const clamped = Math.max(0, Math.min(100, score));
  const level = band(clamped);
  return (
    <div
      className={cn("ia-risk", `ia-risk--${level}`, className)}
      role="meter"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
      aria-label={label}
      {...props}
    >
      <div className="ia-risk-meta">
        <span>{label}</span>
        {showValue ? (
          <strong>
            {Math.round(clamped)} · {level}
          </strong>
        ) : null}
      </div>
      <div className="ia-risk-track">
        <div className="ia-risk-fill" style={{ width: `${clamped}%` }} />
      </div>
    </div>
  );
}
