/**
 * MotiveGrids animation helpers.
 *
 * Scenes are pure functions of time: `render(t)` receives the elapsed time in
 * milliseconds and sets attributes on SVG nodes. These helpers keep that math
 * short and readable.
 */

export const clamp = (v, min = 0, max = 1) => (v < min ? min : v > max ? max : v);
export const lerp = (a, b, p) => a + (b - a) * p;

/** Progress (0..1) of `t` through the window [start, end]. */
export const seg = (t, start, end) => (end <= start ? (t >= end ? 1 : 0) : clamp((t - start) / (end - start)));

/** Rises 0→1 over [a, b], holds, then falls 1→0 over [c, d]. */
export const window4 = (t, a, b, c, d) => Math.min(seg(t, a, b), 1 - seg(t, c, d));

export const ease = {
  linear: (p) => p,
  in: (p) => p * p * p,
  out: (p) => 1 - Math.pow(1 - p, 3),
  inOut: (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2),
  outQuart: (p) => 1 - Math.pow(1 - p, 4),
  outBack: (p) => {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2);
  },
  outElastic: (p) =>
    p === 0 || p === 1 ? p : Math.pow(2, -10 * p) * Math.sin((p * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1,
};

/** Eased progress through a window. */
export const tween = (t, start, end, fn = ease.inOut) => fn(seg(t, start, end));

/** A smooth 0..1..0 oscillation with the given period (ms). */
export const wave = (t, period, phase = 0) => 0.5 - 0.5 * Math.cos(((t / period) + phase) * Math.PI * 2);

/** Deterministic pseudo-random number in [0, 1) for index `i` and `seed`. */
export const rand = (i, seed = 1) => {
  const x = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453123;
  return x - Math.floor(x);
};

/** Point along a polyline of [x, y] pairs at progress p (0..1), by length. */
export function along(points, p) {
  const lens = [];
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    const l = Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
    lens.push(l);
    total += l;
  }
  let d = clamp(p) * total;
  for (let i = 0; i < lens.length; i++) {
    if (d <= lens[i] || i === lens.length - 1) {
      const q = lens[i] === 0 ? 0 : d / lens[i];
      const [x0, y0] = points[i];
      const [x1, y1] = points[i + 1];
      return { x: lerp(x0, x1, q), y: lerp(y0, y1, q), angle: Math.atan2(y1 - y0, x1 - x0) };
    }
    d -= lens[i];
  }
  const last = points[points.length - 1];
  return { x: last[0], y: last[1], angle: 0 };
}

/** Point on a quadratic Bézier curve. */
export function quad(p0, c, p1, p) {
  const u = 1 - p;
  return {
    x: u * u * p0[0] + 2 * u * p * c[0] + p * p * p1[0],
    y: u * u * p0[1] + 2 * u * p * c[1] + p * p * p1[1],
  };
}

/** Format a number with fixed decimals and optional thousands separators. */
export function fmt(n, decimals = 0) {
  const v = Number.isFinite(n) ? n : 0;
  return v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}
