// src/geometry/shell.ts
var PHI = (1 + Math.sqrt(5)) / 2;
var SPIRAL_B = Math.log(PHI) / (Math.PI / 2);
var SHELL_DEVIATION_NOTES = `
Deviation vs docs/brand/mark-*.svg:
- Master marks use hand-tuned polygon fills on a 512\xD7512 canvas; they are not
  a literal dump of this sampler.
- This module matches the *rule* (40\xB0 / 60\xB0 spiral chords + septa) used in the
  moodboard construction sketch. Chamber outlines align visually with the
  faceted silhouette but individual vertices will not equal master path coords.
- Prefer this module for Shell, ChamberMeter, FacetIcon, and construction art.
  Prefer the committed brand SVGs for marketing lockups / OG / favicons.
`.trim();
function shellGeometry(stepDeg = 40, sampleCount = 13, start = 2) {
  const samples = [];
  for (let k = 0; k <= sampleCount; k++) {
    const th = k * stepDeg * Math.PI / 180;
    const r = Math.exp(SPIRAL_B * th);
    samples.push([r * Math.cos(th), -r * Math.sin(th)]);
  }
  const perTurn = Math.round(360 / stepDeg);
  const chambers = [];
  for (let k = start; k < sampleCount; k++) {
    const a = samples[k];
    const b = samples[k + 1];
    const ib = k + 1 - perTurn >= 0 ? samples[k + 1 - perTurn] : [0, 0];
    const ia = k - perTurn >= 0 ? samples[k - perTurn] : [0, 0];
    chambers.push([a, b, ib, ia]);
  }
  return {
    points: samples.slice(start),
    samples,
    chambers,
    perTurn,
    stepDeg,
    start
  };
}
function shellGeometry40() {
  return shellGeometry(40, 13, 2);
}
function shellGeometry60() {
  return shellGeometry(60, 9, 1);
}
function fitPoints(points, width, height, pad = 4) {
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
    map: (p) => [ox + p[0] * scale, oy + p[1] * scale]
  };
}
function pointsToPolygon(points) {
  return points.map((p) => `${p[0].toFixed(2)},${p[1].toFixed(2)}`).join(" ");
}
function pointsToPath(points, closed = true) {
  if (!points.length) return "";
  const [x0, y0] = points[0];
  let d = `M ${x0.toFixed(2)} ${y0.toFixed(2)}`;
  for (let i = 1; i < points.length; i++) {
    const [x, y] = points[i];
    d += ` L ${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  if (closed) d += " Z";
  return d;
}
function fittedChambers(geo, size, pad = 4) {
  const all = [...geo.points, [0, 0]];
  const transform = fitPoints(all, size, size, pad);
  const polygons = geo.chambers.map((c) => pointsToPolygon(c.map(transform.map)));
  return { polygons, transform };
}
function fittedOuterWall(geo, size, pad = 4) {
  const all = [...geo.points, [0, 0]];
  const transform = fitPoints(all, size, size, pad);
  return pointsToPolygon(geo.points.map(transform.map));
}
var CHAMBER_SHADES = [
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
  "#ECE7FF"
];

export { CHAMBER_SHADES, PHI, SHELL_DEVIATION_NOTES, SPIRAL_B, fitPoints, fittedChambers, fittedOuterWall, pointsToPath, pointsToPolygon, shellGeometry, shellGeometry40, shellGeometry60 };
//# sourceMappingURL=chunk-W2LWLFMY.js.map
//# sourceMappingURL=chunk-W2LWLFMY.js.map