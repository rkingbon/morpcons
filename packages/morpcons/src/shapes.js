/**
 * Path builders for icon authors. Each returns a path whose command structure
 * depends only on the shape type (never on its numbers), so the same builder
 * used in two states always produces morphable paths.
 */
const f = (n) => String(Math.round(n * 1000) / 1000);
const rad = (deg) => (deg * Math.PI) / 180;
const pt = (cx, cy, r, deg) => [cx + r * Math.cos(rad(deg)), cy + r * Math.sin(rad(deg))];

/** Straight line. */
export const line = (x1, y1, x2, y2) => `M ${f(x1)} ${f(y1)} L ${f(x2)} ${f(y2)}`;

/** Open polyline through points [[x, y], …]. */
export const poly = (...pts) => 'M ' + pts.map(([x, y]) => `${f(x)} ${f(y)}`).join(' L ');

/** Closed polygon. */
export const polygon = (...pts) => poly(...pts) + ' Z';

/** Circle as two half arcs (morphs to any other `circle`, including r = 0). */
export const circle = (cx, cy, r) =>
  `M ${f(cx - r)} ${f(cy)} A ${f(r)} ${f(r)} 0 0 1 ${f(cx + r)} ${f(cy)} A ${f(r)} ${f(r)} 0 0 1 ${f(cx - r)} ${f(cy)}`;

/**
 * Clockwise arc from angle a0 to a1 in degrees (0° = 3 o'clock, 90° = 6 o'clock).
 * Always two segments of ≤ 180°, so spans of 0–360° morph cleanly.
 */
export function arc(cx, cy, r, a0, a1) {
  const m = (a0 + a1) / 2;
  const [x0, y0] = pt(cx, cy, r, a0);
  const [xm, ym] = pt(cx, cy, r, m);
  const [x1, y1] = pt(cx, cy, r, a1);
  return `M ${f(x0)} ${f(y0)} A ${f(r)} ${f(r)} 0 0 1 ${f(xm)} ${f(ym)} A ${f(r)} ${f(r)} 0 0 1 ${f(x1)} ${f(y1)}`;
}

/** Rounded rectangle (r may be 0). */
export function rect(x, y, w, h, r = 0) {
  r = Math.min(r, w / 2, h / 2);
  const k = 0.5523 * r;
  const R = x + w;
  const B = y + h;
  return [
    `M ${f(x + r)} ${f(y)}`,
    `L ${f(R - r)} ${f(y)}`,
    `C ${f(R - r + k)} ${f(y)} ${f(R)} ${f(y + r - k)} ${f(R)} ${f(y + r)}`,
    `L ${f(R)} ${f(B - r)}`,
    `C ${f(R)} ${f(B - r + k)} ${f(R - r + k)} ${f(B)} ${f(R - r)} ${f(B)}`,
    `L ${f(x + r)} ${f(B)}`,
    `C ${f(x + r - k)} ${f(B)} ${f(x)} ${f(B - r + k)} ${f(x)} ${f(B - r)}`,
    `L ${f(x)} ${f(y + r)}`,
    `C ${f(x)} ${f(y + r - k)} ${f(x + r - k)} ${f(y)} ${f(x + r)} ${f(y)}`,
    'Z',
  ].join(' ');
}

/** Arrowhead (open V) at the end of an arc, pointing along the clockwise tangent. */
export function arcHead(cx, cy, r, deg, size = 3.2) {
  const [x, y] = pt(cx, cy, r, deg);
  const t = rad(deg + 90); // tangent direction
  const back = [x - Math.cos(t) * size, y - Math.sin(t) * size];
  const n = rad(deg); // normal
  const a = [back[0] + Math.cos(n) * size * 0.85, back[1] + Math.sin(n) * size * 0.85];
  const b = [back[0] - Math.cos(n) * size * 0.85, back[1] - Math.sin(n) * size * 0.85];
  return poly(a, [x, y], b);
}

/** 4-point sparkle star centered at (cx, cy) with outer radius R and waist r. */
export function sparkle(cx, cy, R, r) {
  const pts = [];
  for (let i = 0; i < 8; i++) {
    const rr = i % 2 === 0 ? R : r;
    pts.push(pt(cx, cy, rr, -90 + i * 45));
  }
  return polygon(...pts);
}

/** Point on a circle (helper for radial layouts). */
export const polar = pt;

/* ---------- freeform outlines for identity morphs (egg → chick, seed → tree) ---------- */

/**
 * A smooth or cornered curve through points `[x, y]` or `[x, y, k]`, drawn as one cubic
 * segment per edge. `k` is the point's smoothness: 1 = round (Catmull-Rom), 0 = sharp corner,
 * anything between = softened corner. Default k comes from `smooth`.
 *
 * The structure depends only on the point count (and `closed`), so **any two blobs with the
 * same number of points morph into each other**, whatever they look like. Use `resample` to
 * give two outlines the same count and `align` to line up their starting points.
 *
 *   blob(ellipsePts(12, 12, 7, 9, 12))                 // egg-ish oval, 12 segments
 *   blob([[4, 20, 0], [12, 4, 0], [20, 20, 0]])        // sharp triangle, 3 segments
 *   blob(pts, { closed: false })                       // open curve (a stroke, not an outline)
 */
export function blob(pts, { closed = true, smooth = 1, tension = 1 } = {}) {
  const n = pts.length;
  if (n < 2) throw new Error('blob() needs at least 2 points');
  const P = (i) => (closed ? pts[((i % n) + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  const K = (p) => (p.length > 2 ? p[2] : smooth) * tension / 6;
  const segs = closed ? n : n - 1;
  let d = `M ${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < segs; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    const k1 = K(p1), k2 = K(p2);
    d += ` C ${f(p1[0] + (p2[0] - p0[0]) * k1)} ${f(p1[1] + (p2[1] - p0[1]) * k1)} ${f(p2[0] - (p3[0] - p1[0]) * k2)} ${f(p2[1] - (p3[1] - p1[1]) * k2)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return closed ? d + ' Z' : d;
}

/** `n` points around an ellipse, starting at `start` degrees (−90 = top), clockwise. */
export function ellipsePts(cx, cy, rx, ry = rx, n = 12, start = -90) {
  return Array.from({ length: n }, (_, i) => {
    const a = rad(start + (i * 360) / n);
    return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
  });
}

/**
 * Add points along the longest edges until there are `n`, keeping every original point
 * (and its smoothness). New points take the smoothness of the edge's corners only if both
 * are smooth, so straight edges stay straight.
 */
export function resample(pts, n, closed = true) {
  const out = pts.map((p) => p.slice());
  while (out.length < n) {
    let best = 0, len = -1;
    const edges = closed ? out.length : out.length - 1;
    for (let i = 0; i < edges; i++) {
      const a = out[i], b = out[(i + 1) % out.length];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (l > len) { len = l; best = i; }
    }
    const a = out[best], b = out[(best + 1) % out.length];
    const k = Math.min(a.length > 2 ? a[2] : 1, b.length > 2 ? b[2] : 1);
    out.splice(best + 1, 0, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, k]);
  }
  return out;
}

/**
 * Rotate a closed outline's starting point (and optionally reverse it) so it lines up with
 * `target` point by point. Morphs then slide each point a short way instead of twisting.
 */
export function align(pts, target) {
  const n = pts.length;
  if (n !== target.length) throw new Error(`align(): ${n} points vs ${target.length}`);
  let best = pts, score = Infinity;
  for (const seq of [pts, pts.slice().reverse()]) {
    for (let s = 0; s < n; s++) {
      let d = 0;
      for (let i = 0; i < n; i++) {
        const p = seq[(i + s) % n], q = target[i];
        d += (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2;
      }
      if (d < score) { score = d; best = seq.slice(s).concat(seq.slice(0, s)); }
    }
  }
  return best;
}
