/** @mc-source  Rain: light ↔ heavy — two round drops stretch into slanted streaks and three more streaks pour in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
const P = (x, y) => `${f(x)} ${f(y)}`;
// A drop with its tip at T, falling along unit vector u: body circle radius r centred h below the tip.
// With r = 0 every point lies on the axis, so the outline collapses to a straight streak T → T + u·h.
function drop([tx, ty], [ux, uy], h, r) {
  const nx = -uy, ny = ux;
  const at = (a, b) => P(tx + ux * a + nx * b, ty + uy * a + ny * b);
  const k = 0.55 * r;
  return `M ${at(0, 0)} C ${at(0, 0)} ${at(h - r * 0.9, r)} ${at(h, r)} C ${at(h + k, r)} ${at(h + r, k)} ${at(h + r, 0)} ` +
    `C ${at(h + r, -k)} ${at(h + k, -r)} ${at(h, -r)} C ${at(h - r * 0.9, -r)} ${at(0, 0)} ${at(0, 0)} Z`;
}
const down = [0, 1];
const len = Math.hypot(2, 5);
const slant = [-2 / len, 5 / len];
const streak = (x, y) => drop([x, y], slant, 6, 0);
const sl = (x, y) => line(x, y, x + slant[0] * 6, y + slant[1] * 6);

export default registerMorpCon(defineMorpCon({
  name: 'raindrops',
  title: 'Rain',
  category: 'sky',
  tier: 'free',
  tags: ['rain', 'drops', 'shower', 'wet', 'weather'],
  states: ['light', 'heavy'],
  duration: 560,
  parts: {
    a: { d: drop([8.5, 3.5], down, 5.5, 3), heavy: { d: streak(8.6, 3) } },
    b: { d: drop([15.5, 10], down, 5.5, 3), heavy: { d: streak(13.6, 12.5) } },
    c: { d: sl(14.6, 1), draw: 0, opacity: 0, heavy: { d: sl(14.6, 3), draw: 1, opacity: 1 } },
    d: { d: sl(20.6, 1), draw: 0, opacity: 0, heavy: { d: sl(20.6, 3), draw: 1, opacity: 1 } },
    e: { d: sl(7.6, 10.5), draw: 0, opacity: 0, heavy: { d: sl(7.6, 12.5), draw: 1, opacity: 1 } },
  },
  transitions: {
    'light>heavy': {
      a: { span: 0.6, ease: 'in' }, b: { delay: 0.1, span: 0.6, ease: 'in' },
      c: { delay: 0.3, span: 0.5, ease: 'out' }, d: { delay: 0.4, span: 0.5, ease: 'out' }, e: { delay: 0.5, span: 0.5, ease: 'out' },
    },
    'heavy>light': {
      c: { span: 0.35 }, d: { span: 0.35 }, e: { span: 0.35 },
      a: { delay: 0.2, span: 0.8, ease: 'outBack' }, b: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
  },
  loops: {
    heavy: (t) => {
      const fall = (ph) => { const q = ((t / 700 + ph) % 1); return { x: slant[0] * 1.6 * q, y: slant[1] * 1.6 * q, opacity: q > 0.75 ? 1 - (q - 0.75) * 2 : 1 }; };
      return { a: fall(0), b: fall(0.5), c: fall(0.25), d: fall(0.7), e: fall(0.15) };
    },
  },
}));
