import * as React from "react";
import { cn } from "../../utils/cn";

export interface SparklineProps extends React.SVGAttributes<SVGSVGElement> {
  values: number[];
  width?: number;
  height?: number;
  stroke?: string;
}

/** Minimal polyline sparkline for instrument panels. */
export function Sparkline({
  values,
  width = 120,
  height = 28,
  className,
  stroke = "var(--ia-accent)",
  ...props
}: SparklineProps) {
  if (!values.length) return null;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pts = values
    .map((v, i) => {
      const x = (i / Math.max(values.length - 1, 1)) * (width - 2) + 1;
      const y = height - 2 - ((v - min) / span) * (height - 4);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={cn("ia-sparkline", className)}
      aria-hidden
      {...props}
    >
      <polyline
        fill="none"
        stroke={stroke}
        strokeWidth="1.25"
        strokeLinejoin="miter"
        strokeLinecap="square"
        points={pts}
      />
    </svg>
  );
}
