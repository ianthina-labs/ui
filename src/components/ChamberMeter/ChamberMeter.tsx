import * as React from "react";
import { cn } from "../../utils/cn";
import {
  CHAMBER_SHADES,
  fittedChambers,
  shellGeometry40,
} from "../../geometry/shell";

export interface ChamberMeterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Progress 0–1 (or pass `value` 0–100 via score). */
  value?: number;
  /** Alternate 0–100 score API. */
  score?: number;
  size?: number;
  /** Compact linear strip for table cells. */
  variant?: "spiral" | "linear";
  label?: string;
  chambers?: number;
}

function clamp01(n: number) {
  return Math.max(0, Math.min(1, n));
}

export function ChamberMeter({
  value,
  score,
  size = 64,
  variant = "spiral",
  label,
  chambers,
  className,
  ...props
}: ChamberMeterProps) {
  const geo = shellGeometry40();
  const total = chambers ?? geo.chambers.length;
  const ratio = clamp01(
    value != null ? value : score != null ? score / 100 : 0,
  );
  const filled = Math.round(ratio * total);

  if (variant === "linear") {
    return (
      <div
        className={cn("ia-chamber-meter ia-chamber-meter--linear", className)}
        role="meter"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(ratio * 100)}
        aria-label={label ?? "Protection"}
        {...props}
      >
        <div className="ia-chamber-meter-linear-track" aria-hidden>
          {Array.from({ length: total }, (_, i) => (
            <span
              key={i}
              className={cn(
                "ia-chamber-meter-linear-seg",
                i < filled && "ia-chamber-meter-linear-seg--on",
              )}
              style={
                i < filled
                  ? { background: CHAMBER_SHADES[Math.min(i, CHAMBER_SHADES.length - 1)] }
                  : undefined
              }
            />
          ))}
        </div>
      </div>
    );
  }

  const { polygons } = fittedChambers(geo, size, 3);

  return (
    <div
      className={cn("ia-chamber-meter", className)}
      role="meter"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(ratio * 100)}
      aria-label={label ?? "Protection"}
      {...props}
    >
      <svg
        viewBox={`0 0 ${size} ${size}`}
        width={size}
        height={size}
        aria-hidden
      >
        {polygons.map((pts, i) => (
          <polygon
            key={i}
            points={pts}
            fill={
              i < filled
                ? CHAMBER_SHADES[Math.min(i, CHAMBER_SHADES.length - 1)]
                : "none"
            }
            stroke={i < filled ? "var(--ia-bg)" : "var(--ia-border-strong)"}
            strokeWidth={1}
            strokeLinejoin="miter"
          />
        ))}
      </svg>
    </div>
  );
}
