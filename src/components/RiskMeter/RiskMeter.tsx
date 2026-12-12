import * as React from "react";
import { cn } from "../../utils/cn";
import { ChamberMeter } from "../ChamberMeter";

export interface RiskMeterProps extends React.HTMLAttributes<HTMLDivElement> {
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

export function RiskMeter({ score, label = "Protection", showValue = true, className, ...props }: RiskMeterProps) {
  const clamped = Math.max(0, Math.min(100, score));
  const level = band(clamped);
  return (
    <div className={cn("ia-risk", `ia-risk--${level}`, className)} {...props}>
      <ChamberMeter score={clamped} size={40} label={label} />
      <div className="ia-risk-meta">
        <span>{label}</span>
        {showValue ? <strong>{Math.round(clamped)} · {level}</strong> : null}
      </div>
    </div>
  );
}
