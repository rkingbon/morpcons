/** @mc-source  Waterfall: idle ↔ flowing — the water on the ledge pours over the cliff edge and a splash ripples at the base. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, blob, poly } from '../shapes.js';

// Side view: cliff top on the left, face dropping at x = 8; the water runs along the top and over the edge.
const cliff = poly([2.5, 10], [8, 10], [8, 21]);
const stream = (pts) => blob(pts, { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'waterfall',
  title: 'Waterfall',
  category: 'outdoors',
  tier: 'paid',
  tags: ['waterfall', 'falls', 'cascade', 'water', 'cliff'],
  states: ['idle', 'flowing'],
  duration: 600,
  parts: {
    cliff: { d: cliff },
    upper: {
      d: stream([[2.5, 3.5], [5.5, 3.5], [8.5, 3.5], [10.5, 3.8]]),
      flowing: { d: stream([[2.5, 3.5], [11, 3.5], [16, 7.5], [16.5, 16.5]]) },
    },
    lower: {
      d: stream([[2.5, 7], [4.5, 7], [6.5, 7], [7.8, 7.3]]),
      flowing: { d: stream([[2.5, 7], [9, 7], [11.8, 10], [12, 16.5]]) },
    },
    pool: { d: stream([[10.5, 20.5], [13.25, 19.6], [16, 20.5], [18.75, 19.6], [21.5, 20.5]]) },
    s0: { d: arc(14, 18.5, 2.6, 200, 250), origin: [14, 18], opacity: 0, scale: 0.4, flowing: { opacity: 1, scale: 1 } },
    s1: { d: arc(14, 18.5, 2.6, 290, 340), origin: [14, 18], opacity: 0, scale: 0.4, flowing: { opacity: 1, scale: 1 } },
  },
  loops: {
    flowing: (t) => {
      const q = (t / 900) % 1;
      const w = Math.sin(q * Math.PI * 2);
      return {
        upper: { y: w * 0.25 },
        lower: { y: -w * 0.25 },
        s0: { scale: 0.85 + 0.3 * q, opacity: 1 - q * 0.7 },
        s1: { scale: 0.85 + 0.3 * q, opacity: 1 - q * 0.7 },
        pool: { x: w * 0.5 },
      };
    },
  },
  transitions: {
    'idle>flowing': {
      lower: { span: 0.65, ease: 'in' },
      upper: { delay: 0.08, span: 0.65, ease: 'in' },
      pool: { delay: 0.55, span: 0.45, hop: 0.8 },
      s0: { delay: 0.6, span: 0.4, ease: 'outBack' },
      s1: { delay: 0.6, span: 0.4, ease: 'outBack' },
    },
    'flowing>idle': {
      s0: { span: 0.3 }, s1: { span: 0.3 },
      upper: { delay: 0.1, span: 0.75 },
      lower: { delay: 0.15, span: 0.75 },
    },
  },
}));
