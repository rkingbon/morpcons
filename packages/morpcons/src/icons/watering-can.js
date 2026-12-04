/** @mc-source  Watering Can: idle ↔ pouring — the can tips forward on its base and drops sprinkle from the rose. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line, rect } from '../shapes.js';

const O = [11, 16]; // tilt pivot
const TILT = 24;
const body = rect(4, 11, 10, 9, 2);
const handle = blob([[5.5, 11], [6.5, 6.5], [11, 6.2], [12.5, 11]], { closed: false });
const spout = line(14, 17, 18.5, 10.5);
const rose = line(17, 9.2, 20, 11.6);
// Drops fall from where the rose ends up when tilted.
const drops = [[19.5, 15.5], [21, 17.5], [18.5, 19]];

export default registerMorpCon(defineMorpCon({
  name: 'watering-can',
  title: 'Watering Can',
  category: 'outdoors',
  tier: 'free',
  tags: ['watering', 'can', 'garden', 'plants', 'water'],
  states: ['idle', 'pouring'],
  duration: 560,
  parts: {
    ...Object.fromEntries(Object.entries({ body, handle, spout, rose }).map(([k, d]) => [k, {
      d, origin: O, pouring: { rotate: TILT, x: -1.5 },
    }])),
    ...Object.fromEntries(drops.map(([x, y], i) => [`d${i}`, {
      d: circle(x, y, 0.9), fill: 1, origin: [x, y], opacity: 0, y: -2, pouring: { opacity: 1, y: 0 },
    }])),
  },
  loops: {
    pouring: (t) => {
      const out = {};
      drops.forEach((_, i) => {
        const p = ((t / 900) + i * 0.33) % 1;
        out[`d${i}`] = { y: p * 2.5 - 1, opacity: Math.sin(p * Math.PI) * 0.9 + 0.1 };
      });
      return out;
    },
  },
  transitions: {
    'idle>pouring': {
      body: { span: 0.6, ease: 'outBack' }, handle: { span: 0.6, ease: 'outBack' },
      spout: { span: 0.6, ease: 'outBack' }, rose: { span: 0.6, ease: 'outBack' },
      d0: { delay: 0.45, span: 0.45, ease: 'out' },
      d1: { delay: 0.55, span: 0.45, ease: 'out' },
      d2: { delay: 0.5, span: 0.45, ease: 'out' },
    },
    'pouring>idle': {
      d0: { span: 0.3 }, d1: { span: 0.3 }, d2: { span: 0.3 },
      body: { delay: 0.2, span: 0.8 }, handle: { delay: 0.2, span: 0.8 },
      spout: { delay: 0.2, span: 0.8 }, rose: { delay: 0.2, span: 0.8 },
    },
  },
}));
