import * as React from "react";
import { cn } from "../../utils/cn";

export interface SparklineProps extends Omit<React.SVGAttributes<SVGSVGElement>, "values"> {
  values: number[];
  width?: number;
  height?: number;
}

export function Sparkline({ values, width = 96, height = 24, className, ...props }: SparklineProps) {
  if (!values.length) return null;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pts = values.map((v, i) => {
    const x = (i / Math.max(values.length - 1, 1)) * (width - 2) + 1;
    const y = height - 2 - ((v - min) / span) * (height - 4);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className={cn("ia-sparkline", className)} aria-hidden {...props}>
      <polyline fill="none" stroke="var(--ia-accent)" strokeWidth="1.25" strokeLinejoin="miter" strokeLinecap="square" points={pts} />
    </svg>
  );
}
