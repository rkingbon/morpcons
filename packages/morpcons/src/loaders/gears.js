/** @mc-source  Gears: a large and a small gear mesh and turn in opposite directions at a 3 : 2 ratio. */
import { defineLoader, registerLoader } from '../loader.js';
import { circle, polar } from '../shapes.js';

const f = (n) => String(Math.round(n * 1000) / 1000);

/** Gear: a rim circle with n short radial teeth; the first tooth points at `start` (deg). */
function gear(cx, cy, n, rim, tip, start) {
  let d = circle(cx, cy, rim);
  for (let k = 0; k < n; k++) {
    const a = start + (k * 360) / n;
    const [x0, y0] = polar(cx, cy, rim, a);
    const [x1, y1] = polar(cx, cy, tip, a);
    d += ` M ${f(x0)} ${f(y0)} L ${f(x1)} ${f(y1)}`;
  }
  return d;
}

// Big gear: 9 teeth; small gear: 6 teeth. Pitch radii 5.4 and 3.6 (equal tooth spacing), centers 9 apart.
const DIR = -38;
const A = [9.4, 13.6];
const B = polar(A[0], A[1], 9, DIR);
// A tooth points along the contact line; B shows a gap there (half a pitch off).
const gearA = gear(A[0], A[1], 9, 4.5, 6.2, DIR);
const gearB = gear(B[0], B[1], 6, 2.7, 4.4, DIR + 180 + 30);

export default registerLoader(defineLoader({
  name: 'gears',
  title: 'Gears',
  category: 'orbit',
  tier: 'paid',
  tags: ['gears', 'cog', 'settings', 'machine', 'processing', 'mechanism'],
  duration: 5400,
  still: 0,
  parts: {
    a: { d: gearA, origin: A },
    hubA: { d: circle(A[0], A[1], 1.2) },
    b: { d: gearB, origin: B },
  },
  frame(p) {
    // 2 turns × 9 teeth = 3 turns × 6 teeth: both gears land back on their start each cycle.
    return { a: { rotate: p * 720 }, b: { rotate: -p * 1080 } };
  },
}));
