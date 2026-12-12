import * as React from "react";
import { cn } from "../../utils/cn";
import {
  fittedChambers,
  fitPoints,
  PHI,
  pointsToPath,
  shellGeometry40,
  SPIRAL_B,
} from "../../geometry/shell";
import { usePrefersReducedMotion } from "../../motion/hooks";

export interface ShellConstructionFigureProps extends React.HTMLAttributes<HTMLElement> {
  size?: number;
  /** Animate chords/septa drawing in once on mount. */
  animate?: boolean;
  caption?: string;
}

/**
 * Annotated faceted-shell construction: golden spiral sampled every 40°.
 * Used as the Swiss Quant right-column figure.
 */
export function ShellConstructionFigure({
  size = 360,
  animate = true,
  caption = "Outer wall = golden spiral chords · septa join one turn inward",
  className,
  ...props
}: ShellConstructionFigureProps) {
  const reduced = usePrefersReducedMotion();
  const draw = animate && !reduced;
  const geo = React.useMemo(() => shellGeometry40(), []);
  const { polygons, transform } = React.useMemo(
    () => fittedChambers(geo, size, 28),
    [geo, size],
  );
  const wallPath = React.useMemo(
    () => pointsToPath(geo.points.map(transform.map), false),
    [geo, transform],
  );
  const spiralSamples = React.useMemo(() => {
    const all = [...geo.samples, [0, 0] as const];
    const fit = fitPoints(all, size, size, 28);
    return geo.samples.map(fit.map);
  }, [geo, size]);

  return (
    <figure className={cn("ia-shell-figure", className)} {...props}>
      <div className="ia-shell-figure-meta ia-mono">Fig. 01 · shell construction</div>
      <svg
        viewBox={`0 0 ${size} ${size}`}
        width={size}
        height={size}
        role="img"
        aria-label="Faceted shell construction from a golden spiral sampled every 40 degrees"
        className="ia-shell-figure-svg"
      >
        <title>Shell construction · 40° samples</title>
        {polygons.map((pts, i) => (
          <polygon
            key={`fill-${i}`}
            points={pts}
            fill={i < 6 ? "rgba(123,78,255,0.12)" : "transparent"}
            stroke="transparent"
          />
        ))}
        <path
          d={wallPath}
          fill="none"
          stroke="#7B4EFF"
          strokeWidth={1.5}
          pathLength={1}
          className={cn("ia-shell-figure-stroke", draw && "ia-shell-figure-stroke--draw")}
          style={draw ? { animationDelay: "0.05s" } : undefined}
        />
        {geo.chambers.map((c, i) => {
          const mapped = c.map(transform.map);
          const d = pointsToPath([mapped[0]!, mapped[3]!], false);
          return (
            <path
              key={`sep-${i}`}
              d={d}
              fill="none"
              stroke="#16122A"
              strokeWidth={1}
              pathLength={1}
              className={cn("ia-shell-figure-stroke", draw && "ia-shell-figure-stroke--draw")}
              style={draw ? { animationDelay: `${0.2 + i * 0.07}s` } : undefined}
            />
          );
        })}
        {polygons.map((pts, i) => (
          <polygon
            key={`edge-${i}`}
            points={pts}
            fill="none"
            stroke="#16122A"
            strokeWidth={1}
            pathLength={1}
            className={cn("ia-shell-figure-stroke", draw && "ia-shell-figure-stroke--draw")}
            style={draw ? { animationDelay: `${0.9 + i * 0.04}s` } : undefined}
          />
        ))}
        {spiralSamples.slice(2).map((p, i) => {
          const prev = spiralSamples[i + 1];
          if (!prev) return null;
          const mid: [number, number] = [(p[0] + prev[0]) / 2, (p[1] + prev[1]) / 2];
          return (
            <g key={`ann-${i}`}>
              <circle cx={p[0]} cy={p[1]} r={2} fill="#7B4EFF" />
              {i % 3 === 0 ? (
                <text
                  x={mid[0] + 6}
                  y={mid[1]}
                  fontFamily="JetBrains Mono, monospace"
                  fontSize={8}
                  fill="#5C556B"
                >
                  40°
                </text>
              ) : null}
            </g>
          );
        })}
        <text
          x={24}
          y={size - 22}
          fontFamily="JetBrains Mono, monospace"
          fontSize={9}
          fill="#5C556B"
        >
          {`r(theta)=e^(b*theta)  b~${SPIRAL_B.toFixed(4)}`}
        </text>
        <text
          x={24}
          y={size - 10}
          fontFamily="JetBrains Mono, monospace"
          fontSize={9}
          fill="#5C556B"
        >
          {`phi=${PHI.toFixed(5)}  step=40deg  septa k->k-9`}
        </text>
      </svg>
      {caption ? <figcaption className="ia-shell-figure-caption ia-mono">{caption}</figcaption> : null}
    </figure>
  );
}
