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
