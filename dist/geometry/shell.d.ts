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
declare const PHI: number;
/** Growth constant for a 90° golden spiral: ln(φ)/(π/2) ≈ 0.306349 */
declare const SPIRAL_B: number;
type Point = readonly [number, number];
type Chamber = readonly [Point, Point, Point, Point];
interface ShellGeometry {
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
interface FitTransform {
    map: (p: Point) => Point;
    scale: number;
    origin: Point;
}
declare const SHELL_DEVIATION_NOTES: string;
/** Sample spiral points and build chamber quads. */
declare function shellGeometry(stepDeg?: number, sampleCount?: number, start?: number): ShellGeometry;
/** Default large mark geometry (40° septa, 11 chambers). */
declare function shellGeometry40(): ShellGeometry;
/** Small-size mark geometry (60° septa). */
declare function shellGeometry60(): ShellGeometry;
/** Fit points into a viewBox with padding. */
declare function fitPoints(points: readonly Point[], width: number, height: number, pad?: number): FitTransform;
declare function pointsToPolygon(points: readonly Point[]): string;
declare function pointsToPath(points: readonly Point[], closed?: boolean): string;
/** Chamber polygon strings fitted to a square viewBox. */
declare function fittedChambers(geo: ShellGeometry, size: number, pad?: number): {
    polygons: string[];
    transform: FitTransform;
};
/** Outer wall polyline (facet chords) fitted to viewBox. */
declare function fittedOuterWall(geo: ShellGeometry, size: number, pad?: number): string;
/** Violet ramp for sealed chambers (core → rim), matching brand facet fills. */
declare const CHAMBER_SHADES: readonly ["#3A27A8", "#4A2FC6", "#5B3CE2", "#6A45F0", "#7B4EFF", "#8D66FF", "#9B7CFF", "#A892FF", "#B6A3FF", "#C3B4FF", "#CFC3FF", "#DAD1FF", "#E4DDFF", "#ECE7FF"];

export { CHAMBER_SHADES, type Chamber, type FitTransform, PHI, type Point, SHELL_DEVIATION_NOTES, SPIRAL_B, type ShellGeometry, fitPoints, fittedChambers, fittedOuterWall, pointsToPath, pointsToPolygon, shellGeometry, shellGeometry40, shellGeometry60 };
