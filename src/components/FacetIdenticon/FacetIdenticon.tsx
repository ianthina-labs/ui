import * as React from "react";
import { cn } from "../../utils/cn";

export interface FacetIdenticonProps extends React.SVGAttributes<SVGSVGElement> {
  address: string;
  size?: number;
  title?: string;
}

const PALETTE = [
  "#7B4EFF",
  "#6C4CF1",
  "#5B3CE2",
  "#8B6FFF",
  "#A892FF",
  "#3A27A8",
  "#2a2a32",
  "#4a4a55",
  "#6e6e78",
  "#16122A",
  "#C9B8FF",
  "#110E1C",
] as const;

function hashAddress(address: string): number {
  const normalized = address.trim().toLowerCase();
  let h = 2166136261;
  for (let i = 0; i < normalized.length; i++) {
    h ^= normalized.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pick(n: number, salt: number): number {
  return (Math.imul(n ^ salt, 2654435761) >>> 0) % PALETTE.length;
}

/** Deterministic faceted mark derived from an address hash. */
export function FacetIdenticon({
  address,
  size = 28,
  title,
  className,
  ...props
}: FacetIdenticonProps) {
  const seed = React.useMemo(() => hashAddress(address || "0x0"), [address]);
  const facets = React.useMemo(() => {
    const cx = 16;
    const cy = 16;
    const count = 5 + (seed % 3);
    const polys: { points: string; fill: string }[] = [];

    for (let i = 0; i < count; i++) {
      const a0 = ((seed >> (i * 3)) % 360) * (Math.PI / 180);
      const a1 = a0 + (0.55 + ((seed >> (i + 2)) % 40) / 100) * Math.PI;
      const rOuter = 13 - (i % 3) * 1.5;
      const rInner = rOuter * (0.35 + ((seed >> (i + 5)) % 25) / 100);
      const x1 = cx + Math.cos(a0) * rOuter;
      const y1 = cy + Math.sin(a0) * rOuter;
      const x2 = cx + Math.cos(a1) * rOuter;
      const y2 = cy + Math.sin(a1) * rOuter;
      const x3 = cx + Math.cos((a0 + a1) / 2) * rInner;
      const y3 = cy + Math.sin((a0 + a1) / 2) * rInner;
      // Shell-ish wedge: outer edge + inward septum tip
      const x4 = cx + Math.cos(a0 + 0.12) * (rOuter * 0.72);
      const y4 = cy + Math.sin(a0 + 0.12) * (rOuter * 0.72);
      polys.push({
        points: [
          `${x1.toFixed(2)},${y1.toFixed(2)}`,
          `${x2.toFixed(2)},${y2.toFixed(2)}`,
          `${x3.toFixed(2)},${y3.toFixed(2)}`,
          `${x4.toFixed(2)},${y4.toFixed(2)}`,
        ].join(" "),
        fill: PALETTE[pick(seed, i * 17 + 3)]!,
      });
    }

    // Core chamber
    polys.push({
      points: "16,11 20,14 18,20 14,20 12,14",
      fill: PALETTE[pick(seed, 99)]!,
    });

    return polys;
  }, [seed]);

  const label = title ?? `Agent ${address.slice(0, 6)}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      className={cn("ia-facet-identicon", className)}
      {...props}
    >
      <title>{label}</title>
      <rect width="32" height="32" fill="var(--ia-bg-sunken, #110E1C)" />
      {facets.map((f, i) => (
        <polygon
          key={i}
          points={f.points}
          fill={f.fill}
          stroke="var(--ia-bg, #16122A)"
          strokeWidth={0.6}
          strokeLinejoin="miter"
        />
      ))}
    </svg>
  );
}
