import * as React from "react";
import { cn } from "../../utils/cn";
import {
  CHAMBER_SHADES,
  fittedChambers,
  shellGeometry40,
  shellGeometry60,
} from "../../geometry/shell";

export type ShellVariant = "violet" | "mono" | "outline";
export type ShellTone = "light" | "dark" | "auto";

export interface ShellProps extends React.SVGAttributes<SVGSVGElement> {
  size?: number;
  variant?: ShellVariant;
  /** Force 40° or 60° geometry. Default: auto — 60° when size < 32. */
  step?: 40 | 60 | "auto";
  title?: string;
}

/**
 * Faceted shell mark from the parametric geometry module.
 * Small sizes switch to 60° septa for legibility.
 */
export function Shell({
  size = 32,
  variant = "violet",
  step = "auto",
  className,
  title = "Ianthina",
  ...props
}: ShellProps) {
  const use60 = step === 60 || (step === "auto" && size < 32);
  const geo = use60 ? shellGeometry60() : shellGeometry40();
  const { polygons } = fittedChambers(geo, 512, 36);
  const n = polygons.length;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      width={size}
      height={size}
      role="img"
      aria-label={title}
      className={cn("ia-shell", className)}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      {polygons.map((pts, i) => {
        if (variant === "outline") {
          return (
            <polygon
              key={i}
              points={pts}
              fill="none"
              stroke="currentColor"
              strokeWidth={size < 24 ? 14 : 10}
              strokeLinejoin="miter"
            />
          );
        }
        if (variant === "mono") {
          return (
            <polygon
              key={i}
              points={pts}
              fill="currentColor"
              stroke="none"
            />
          );
        }
        const shade = CHAMBER_SHADES[Math.min(i, CHAMBER_SHADES.length - 1)]!;
        // Reverse ramp so core (last chambers) are deepest violet
        const fill = CHAMBER_SHADES[Math.min(n - 1 - i, CHAMBER_SHADES.length - 1)] ?? shade;
        return <polygon key={i} points={pts} fill={fill} stroke="none" />;
      })}
    </svg>
  );
}
