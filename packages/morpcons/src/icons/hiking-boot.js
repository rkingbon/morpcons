/** @mc-source  Hiking Boot: idle ↔ walking — the boot rocks heel to toe and footprint dashes trail off behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, rect } from '../shapes.js';

// Boot facing right: tall shaft, padded collar, rounded toe. Sole is a separate chunky rect.
const upper = blob([
  [6, 16, 0], [6, 3.5, 0.3], [11.5, 3.5, 0.3], [12, 8.5, 0.4], [17.5, 10.8], [20.5, 13.2], [21, 16, 0],
]);
const sole = rect(5, 16, 17, 2.8, 1.2);
const O = [13, 19];
const prints = [[2.5, 21, 4.5, 21], [7.5, 21, 9.5, 21], [12.5, 21, 14.5, 21]];

export default registerMorpCon(defineMorpCon({
  name: 'hiking-boot',
  title: 'Hiking Boot',
  category: 'outdoors',
  tier: 'paid',
  tags: ['hiking', 'boot', 'trek', 'walk', 'trail'],
  states: ['idle', 'walking'],
  duration: 560,
  parts: {
    upper: { d: upper, origin: O, walking: { rotate: -6, y: -1 } },
    sole: { d: sole, origin: O, walking: { rotate: -6, y: -1 } },
    lace1: { d: line(11.8, 6.2, 9.8, 6.8), origin: O, walking: { rotate: -6, y: -1 } },
    lace2: { d: line(14.6, 9.6, 13, 11.6), origin: O, walking: { rotate: -6, y: -1 } },
    ...Object.fromEntries(prints.map(([x1, y1, x2, y2], i) => [`p${i}`, {
      d: line(x1 + 1, y1, x1 + 1, y2), opacity: 0, walking: { d: line(x1, y1, x2, y2), opacity: 1 },
    }])),
  },
  loops: {
    walking: (t) => {
      const p = (t / 1100) % 1;
      const rock = Math.sin(p * Math.PI * 2) * 7; // heel → toe
      const lift = -Math.abs(Math.sin(p * Math.PI * 2)) * 0.8;
      const out = {};
      for (const k of ['upper', 'sole', 'lace1', 'lace2']) out[k] = { rotate: rock, y: lift };
      prints.forEach((_, i) => {
        const q = (p + i / 3) % 1;
        out[`p${i}`] = { x: -q * 2, opacity: Math.sin(q * Math.PI) * 1.4 };
      });
      return out;
    },
  },
  transitions: {
    'idle>walking': {
      upper: { span: 0.6, ease: 'outBack' },
      sole: { span: 0.6, ease: 'outBack' },
      lace1: { span: 0.6, ease: 'outBack' },
      lace2: { span: 0.6, ease: 'outBack' },
      p2: { delay: 0.3, span: 0.4, ease: 'out' },
      p1: { delay: 0.45, span: 0.4, ease: 'out' },
      p0: { delay: 0.6, span: 0.4, ease: 'out' },
    },
    'walking>idle': {
      p0: { span: 0.35 }, p1: { delay: 0.1, span: 0.35 }, p2: { delay: 0.2, span: 0.35 },
      upper: { delay: 0.2, span: 0.8, ease: 'spring' },
      sole: { delay: 0.2, span: 0.8, ease: 'spring' },
      lace1: { delay: 0.2, span: 0.8, ease: 'spring' },
      lace2: { delay: 0.2, span: 0.8, ease: 'spring' },
    },
  },
}));
