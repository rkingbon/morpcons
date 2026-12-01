/** @mc-source  Flask: idle ↔ bubbling — bubbles rise through the liquid and pop at the neck. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const body = 'M 9.5 3 L 9.5 9 L 4.4 18 C 3.7 19.3 4.6 21 6.1 21 L 17.9 21 C 19.4 21 20.3 19.3 19.6 18 L 14.5 9 L 14.5 3';

// bubbles: hidden at rest, risen + faded in a loop while bubbling
const bubble = (x, y, r) => ({ d: circle(x, y, r), origin: [x, y], fill: 1, scale: 0, opacity: 0, bubbling: { scale: 1, opacity: 1 } });
const rise = (t, period, offset, dist) => {
  const p = ((t / period + offset) % 1 + 1) % 1;
  return { y: -p * dist, opacity: Math.sin(p * Math.PI), scale: 0.7 + 0.5 * p };
};

export default registerMorpCon(defineMorpCon({
  name: 'flask',
  title: 'Flask',
  category: 'lab',
  tier: 'free',
  tags: ['flask', 'chemistry', 'experiment', 'lab', 'science'],
  states: ['idle', 'bubbling'],
  duration: 520,
  parts: {
    body: { d: body },
    rim: { d: line(8, 3, 16, 3) },
    liquid: { d: line(6.4, 14.5, 17.6, 14.5) },
    b1: bubble(10, 18.3, 0.6),
    b2: bubble(14.2, 17.6, 0.5),
    b3: bubble(12, 8.2, 0.5),
  },
  loops: {
    bubbling: (t) => ({
      b1: rise(t, 1100, 0, 3),
      b2: rise(t, 1100, 0.5, 2.4),
      b3: rise(t, 900, 0.25, 3),
    }),
  },
  transitions: {
    'idle>bubbling': {
      liquid: { hop: 0.8, span: 0.5 },
      b1: { delay: 0.15, span: 0.5, ease: 'outBack' },
      b2: { delay: 0.3, span: 0.5, ease: 'outBack' },
      b3: { delay: 0.45, span: 0.55, ease: 'outBack' },
    },
    'bubbling>idle': { b1: { span: 0.5 }, b2: { span: 0.5 }, b3: { span: 0.5 } },
  },
}));
