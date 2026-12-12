/**
 * Parametric faceted-shell geometry.
 *
 * Construction rule (moodboard):
 * - Sample a golden logarithmic spiral r(θ) = e^(bθ) every `stepDeg` degrees
 *   where b = ln(φ) / (π/2).
 * - Join consecutive samples with straight chords (= facets / outer wall).
 * - Each septum joins vertex k to the vertex one full turn inward (k → k − per),
 *   where per = 360 / stepDeg (9 for 40°, 6 for 60°).
 *
 * Master mark SVGs in docs/brand/ are hand-authored facet fills. This module
 * regenerates the same *construction* (chambers as quads). Exact vertex
 * coordinates will deviate from the master paths — see `SHELL_DEVIATION_NOTES`.
 */

export const PHI = (1 + Math.sqrt(5)) / 2;
/** Growth constant for a 90° golden spiral: ln(φ)/(π/2) ≈ 0.306349 */
export const SPIRAL_B = Math.log(PHI) / (Math.PI / 2);

export type Point = readonly [number, number];
export type Chamber = readonly [Point, Point, Point, Point];

export interface ShellGeometry {
  /** Sample points from `start` onward (wall vertices). */
  points: Point[];
  /** Full sample list including origin-side samples (index 0…n). */
  samples: Point[];
  /** Chamber quads [outerA, outerB, innerB, innerA]. */
  chambers: Chamber[];
  /** Samples per full turn (360 / stepDeg). */
  perTurn: number;
  stepDeg: number;
  start: number;
}

export interface FitTransform {
  map: (p: Point) => Point;
  scale: number;
  origin: Point;
}

export const SHELL_DEVIATION_NOTES = `
Deviation vs docs/brand/mark-*.svg:
- Master marks use hand-tuned polygon fills on a 512×512 canvas; they are not
  a literal dump of this sampler.
- This module matches the *rule* (40° / 60° spiral chords + septa) used in the
  moodboard construction sketch. Chamber outlines align visually with the
  faceted silhouette but individual vertices will not equal master path coords.
- Prefer this module for Shell, ChamberMeter, FacetIcon, and construction art.
  Prefer the committed brand SVGs for marketing lockups / OG / favicons.
`.trim();

/** Sample spiral points and build chamber quads. */
export function shellGeometry(
  stepDeg: number = 40,
  sampleCount: number = 13,
  start: number = 2,
): ShellGeometry {
  const samples: Point[] = [];
  for (let k = 0; k <= sampleCount; k++) {
    const th = (k * stepDeg * Math.PI) / 180;
    const r = Math.exp(SPIRAL_B * th);
    samples.push([r * Math.cos(th), -r * Math.sin(th)]);
  }
  const perTurn = Math.round(360 / stepDeg);
  const chambers: Chamber[] = [];
  for (let k = start; k < sampleCount; k++) {
    const a = samples[k]!;
    const b = samples[k + 1]!;
    const ib: Point = k + 1 - perTurn >= 0 ? samples[k + 1 - perTurn]! : [0, 0];
    const ia: Point = k - perTurn >= 0 ? samples[k - perTurn]! : [0, 0];
    chambers.push([a, b, ib, ia]);
  }
  return {
    points: samples.slice(start),
    samples,
    chambers,
    perTurn,
    stepDeg,
    start,
  };
}

/** Default large mark geometry (40° septa, 11 chambers). */
export function shellGeometry40(): ShellGeometry {
  return shellGeometry(40, 13, 2);
}

/** Small-size mark geometry (60° septa). */
export function shellGeometry60(): ShellGeometry {
  return shellGeometry(60, 9, 1);
}

/** Fit points into a viewBox with padding. */
export function fitPoints(
  points: readonly Point[],
  width: number,
  height: number,
  pad: number = 4,
): FitTransform {
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const x0 = Math.min(...xs);
  const x1 = Math.max(...xs);
  const y0 = Math.min(...ys);
  const y1 = Math.max(...ys);
  const scale = Math.min((width - 2 * pad) / (x1 - x0 || 1), (height - 2 * pad) / (y1 - y0 || 1));
  const ox = pad + (width - 2 * pad - (x1 - x0) * scale) / 2 - x0 * scale;
  const oy = pad + (height - 2 * pad - (y1 - y0) * scale) / 2 - y0 * scale;
  return {
    scale,
    origin: [ox, oy],
    map: (p) => [ox + p[0] * scale, oy + p[1] * scale],
  };
}

export function pointsToPolygon(points: readonly Point[]): string {
  return points.map((p) => `${p[0].toFixed(2)},${p[1].toFixed(2)}`).join(" ");
}

export function pointsToPath(points: readonly Point[], closed = true): string {
  if (!points.length) return "";
  const [x0, y0] = points[0]!;
  let d = `M ${x0.toFixed(2)} ${y0.toFixed(2)}`;
  for (let i = 1; i < points.length; i++) {
    const [x, y] = points[i]!;
    d += ` L ${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  if (closed) d += " Z";
  return d;
}

/** Chamber polygon strings fitted to a square viewBox. */
export function fittedChambers(
  geo: ShellGeometry,
  size: number,
  pad: number = 4,
): { polygons: string[]; transform: FitTransform } {
  const all: Point[] = [...geo.points, [0, 0]];
  const transform = fitPoints(all, size, size, pad);
  const polygons = geo.chambers.map((c) => pointsToPolygon(c.map(transform.map)));
  return { polygons, transform };
}

/** Outer wall polyline (facet chords) fitted to viewBox. */
export function fittedOuterWall(
  geo: ShellGeometry,
  size: number,
  pad: number = 4,
): string {
  const all: Point[] = [...geo.points, [0, 0]];
  const transform = fitPoints(all, size, size, pad);
  return pointsToPolygon(geo.points.map(transform.map));
}

/** Violet ramp for sealed chambers (core → rim), matching brand facet fills. */
export const CHAMBER_SHADES = [
  "#3A27A8",
  "#4A2FC6",
  "#5B3CE2",
  "#6A45F0",
  "#7B4EFF",
  "#8D66FF",
  "#9B7CFF",
  "#A892FF",
  "#B6A3FF",
  "#C3B4FF",
  "#CFC3FF",
  "#DAD1FF",
  "#E4DDFF",
  "#ECE7FF",
] as const;
