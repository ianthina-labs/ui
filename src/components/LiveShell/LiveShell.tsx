import * as React from "react";
import { cn } from "../../utils/cn";
import {
  CHAMBER_SHADES,
  fittedChambers,
  shellGeometry40,
  shellGeometry60,
} from "../../geometry/shell";
import { usePrefersReducedMotion } from "../../motion/hooks";

export type LiveShellState = "idle" | "thinking" | "working" | "success" | "danger";

export interface LiveShellProps extends React.SVGAttributes<SVGSVGElement> {
  size?: number;
  /** 0–1 chambers lit (protection / progress). */
  progress?: number;
  state?: LiveShellState;
  /** Force geometry step. */
  step?: 40 | 60 | "auto";
  /** Prefer static mark (no animation classes). */
  staticFallback?: boolean;
  title?: string;
}

/**
 * Animated faceted shell — hero presence + agent avatar.
 * Chamber lighting tracks `progress`; `state` drives breath / shimmer / seal.
 * Falls back to a static SVG under reduced motion or `staticFallback`.
 */
export function LiveShell({
  size = 160,
  progress = 0.45,
  state = "idle",
  step = "auto",
  staticFallback = false,
  className,
  title = "Ianthina",
  ...props
}: LiveShellProps) {
  const reduced = usePrefersReducedMotion();
  const use60 = step === 60 || (step === "auto" && size < 48);
  const geo = use60 ? shellGeometry60() : shellGeometry40();
  const { polygons } = fittedChambers(geo, 512, 36);
  const n = polygons.length;
  const lit = Math.round(Math.min(1, Math.max(0, progress)) * n);
  const animate = !reduced && !staticFallback;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      width={size}
      height={size}
      role="img"
      aria-label={`${title} · ${state}`}
      className={cn(
        "ia-live-shell",
        animate && `ia-live-shell--${state}`,
        className,
      )}
      data-state={state}
      {...props}
    >
      <title>{`${title} (${state})`}</title>
      <defs>
        <linearGradient id="ia-live-sheen" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B7A4FF" stopOpacity="0.35" />
          <stop offset="50%" stopColor="#7B4EFF" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#3A27A8" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g className="ia-live-shell-body">
        {polygons.map((pts, i) => {
          const on = i < lit;
          const fill = on
            ? (CHAMBER_SHADES[Math.min(n - 1 - i, CHAMBER_SHADES.length - 1)] ?? "#7B4EFF")
            : "rgba(123,78,255,0.08)";
          return (
            <polygon
              key={i}
              points={pts}
              className={cn("ia-live-shell-facet", on && "ia-live-shell-facet--on")}
              fill={fill}
              stroke={on ? "rgba(183,164,255,0.35)" : "rgba(123,78,255,0.12)"}
              strokeWidth={on ? 3 : 2}
              strokeLinejoin="miter"
              style={animate ? { animationDelay: `${i * 40}ms` } : undefined}
            />
          );
        })}
      </g>
      {state === "thinking" || state === "working" ? (
        <rect
          className="ia-live-shell-sheen"
          x="0"
          y="0"
          width="512"
          height="512"
          fill="url(#ia-live-sheen)"
          style={{ mixBlendMode: "screen", pointerEvents: "none" }}
        />
      ) : null}
      {state === "success" ? (
        <circle
          className="ia-live-shell-seal"
          cx="256"
          cy="256"
          r="18"
          fill="#7B4EFF"
          opacity="0.9"
        />
      ) : null}
    </svg>
  );
}
