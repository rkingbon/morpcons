/** @mc-source  Soldering Iron: cold ↔ hot — the tip glows and two wisps of smoke curl up from it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

// Drawn horizontally (tip on the left), then tilted -45° around C so the tip points down-left.
const C = [12, 12];
const handle = rect(11.5, 9.75, 10, 4.5, 2.25);
const ring = line(14.5, 9.75, 14.5, 14.25);
const shaft = line(5.5, 12, 11.5, 12);
const tip = 'M 5.5 10.9 L 5.5 13.1 L 2.8 12 Z';
const tilt = (d, extra = {}) => ({ d, origin: C, rotate: -45, ...extra });
const wisp = (x, y, h) => `M ${x} ${y} C ${x - 1.5} ${y - h * 0.3} ${x + 1.5} ${y - h * 0.6} ${x} ${y - h}`;

export default registerMorpCon(defineMorpCon({
  name: 'soldering-iron',
  title: 'Soldering Iron',
  category: 'workshop',
  tier: 'paid',
  tags: ['solder', 'soldering', 'electronics', 'iron'],
  states: ['cold', 'hot'],
  duration: 520,
  parts: {
    handle: tilt(handle),
    ring: tilt(ring),
    shaft: tilt(shaft),
    tip: tilt(tip, { hot: { fill: 1 } }),
    smokeA: { d: wisp(4.5, 14.5, 7), draw: 0, opacity: 0, hot: { draw: 1, opacity: 1 } },
    smokeB: { d: wisp(8, 13, 6), draw: 0, opacity: 0, hot: { draw: 1, opacity: 1 } },
  },
  loops: {
    hot: (t) => {
      const p = (t / 1400) % 1;
      const q = (p + 0.5) % 1;
      return {
        smokeA: { y: -1.2 * p, opacity: 1 - 0.7 * p },
        smokeB: { y: -1.2 * q, opacity: 1 - 0.7 * q },
        tip: { opacity: 0.8 + 0.2 * Math.sin(t / 200) },
      };
    },
  },
  transitions: {
    'cold>hot': {
      tip: { span: 0.4, pop: 0.25 },
      smokeA: { delay: 0.35, span: 0.65, ease: 'out' },
      smokeB: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'hot>cold': { smokeA: { span: 0.5 }, smokeB: { span: 0.5 }, tip: { delay: 0.3, span: 0.7 } },
  },
}));
