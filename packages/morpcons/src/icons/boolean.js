/** @mc-source  Boolean: union → subtract → intersect — two overlapping circles stay put while the filled result reshapes from merged blob to crescent to lens. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

const R = 6;
const A = [8.5, 12];
const B = [15.5, 12];
const h = Math.sqrt(R * R - 3.5 * 3.5);
const TOP = [12, 12 - h, 0];
const BOT = [12, 12 + h, 0];
const angA = (Math.atan2(h, 3.5) * 180) / Math.PI; // angle of the crossing points seen from A
const M = 6; // samples per arc
const along = ([cx, cy], a0, a1) =>
  Array.from({ length: M }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * (i + 1)) / (M + 1)) * Math.PI) / 180;
    return [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  });
// result outlines, clockwise from the top crossing; angles are seen from each circle's centre
const result = {
  union: [TOP, ...along(B, -180 + angA, 180 - angA), BOT, ...along(A, angA, 360 - angA)],
  subtract: [TOP, ...along(B, -180 + angA, -180 - angA), BOT, ...along(A, angA, 360 - angA)],
  intersect: [TOP, ...along(A, -angA, angA), BOT, ...along(B, 180 - angA, 180 + angA)],
};

export default registerMorpCon(defineMorpCon({
  name: 'boolean',
  title: 'Boolean',
  category: 'creative',
  tier: 'paid',
  tags: ['boolean', 'union', 'subtract', 'intersect'],
  states: ['union', 'subtract', 'intersect'],
  duration: 560,
  parts: {
    result: { d: blob(result.union), fill: 1, subtract: { d: blob(result.subtract), fill: 1 }, intersect: { d: blob(result.intersect), fill: 1 } },
    a: { d: circle(A[0], A[1], R) },
    b: { d: circle(B[0], B[1], R) },
  },
  timing: { result: { ease: 'inOut' } },
}));
