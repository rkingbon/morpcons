/** @mc-source  Satellite: a moon circles a ringed planet on a tilted orbit, dimming and shrinking as it passes behind. */
import { defineLoader, registerLoader } from '../loader.js';

const f = (n) => String(Math.round(n * 1000) / 1000);
const PR = 3.6; // planet radius
const TILT = (-22 * Math.PI) / 180;
const RING_RX = 7.4;
const RING_RY = 2.1;
const GAP = 1.9; // clearance between crossing strokes

/** Point on an ellipse (rx, ry) about the center, tilted. sin(t) > 0 is the near side. */
function tilted(rx, ry, t, tilt = TILT) {
  const x = rx * Math.cos(t);
  const y = ry * Math.sin(t);
  return [12 + x * Math.cos(tilt) - y * Math.sin(tilt), 12 + x * Math.sin(tilt) + y * Math.cos(tilt)];
}

/** Join sampled points into subpaths, skipping the ones `hide` rejects. */
function runs(points, hide) {
  const out = [];
  let run = [];
  for (const q of points) {
    if (hide(q)) {
      if (run.length > 1) out.push(run);
      run = [];
    } else run.push(q);
  }
  if (run.length > 1) out.push(run);
  return out.map((r) => 'M ' + r.map(([x, y]) => `${f(x)} ${f(y)}`).join(' L ')).join(' ');
}

const ringPts = Array.from({ length: 121 }, (_, i) => {
  const t = (i / 120) * 2 * Math.PI;
  return [...tilted(RING_RX, RING_RY, t), Math.sin(t)];
});
const frontRing = ringPts.filter((q) => q[2] > 0);
const distToFront = (x, y) => Math.min(...frontRing.map(([a, b]) => Math.hypot(a - x, b - y)));

// Ring: hidden where its far half goes behind the planet.
const RING = runs(ringPts, ([x, y, s]) => s < 0 && Math.hypot(x - 12, y - 12) < PR + GAP * 0.8);
// Planet: hidden where the near half of the ring passes in front of it.
const PLANET = runs(
  Array.from({ length: 97 }, (_, i) => {
    const a = -Math.PI / 2 + (i / 96) * 2 * Math.PI;
    return [12 + PR * Math.cos(a), 12 + PR * Math.sin(a)];
  }),
  ([x, y]) => distToFront(x, y) < GAP,
);

const MOON_TILT = (58 * Math.PI) / 180;
function moon(p) {
  const t = Math.PI / 2 - 2 * Math.PI * p; // starts at the near side, travels counter-clockwise
  const [x, y] = tilted(9.2, 3, t, MOON_TILT);
  const depth = Math.sin(t); // 1 nearest, -1 farthest
  const back = Math.max(0, -depth);
  // Over the planet disc on the far side the moon is all but hidden.
  const overlap = Math.max(0, Math.min(1, (PR + 2.2 - Math.hypot(x - 12, y - 12)) / 2.2));
  const opacity = 1 - 0.6 * back - 0.32 * overlap * back;
  const r = 1.25 + 0.3 * depth;
  const cx = x;
  return { d: `M ${f(cx - r)} ${f(y)} A ${f(r)} ${f(r)} 0 0 1 ${f(cx + r)} ${f(y)} A ${f(r)} ${f(r)} 0 0 1 ${f(cx - r)} ${f(y)}`, opacity };
}

export default registerLoader(defineLoader({
  name: 'satellite',
  title: 'Satellite',
  category: 'orbit',
  tier: 'paid',
  tags: ['satellite', 'planet', 'saturn', 'moon', 'orbit', 'space'],
  duration: 2400,
  still: 0.16,
  parts: {
    planet: { d: PLANET },
    ring: { d: RING },
    moon: { ...moon(0), fill: 1 },
  },
  frame(p) {
    return { moon: moon(p) };
  },
}));
