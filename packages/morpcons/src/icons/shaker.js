/** @mc-source  Protein Shaker: idle ↔ shaking — the shaker tilts and jiggles while the whisk ball rattles inside and shake marks flick out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, rect } from '../shapes.js';

const O = [12, 13];
const BOTTLE = ['lid', 'spout', 'body'];

export default registerMorpCon(defineMorpCon({
  name: 'shaker',
  title: 'Protein Shaker',
  category: 'fitness',
  tier: 'paid',
  tags: ['shaker', 'protein', 'shake', 'supplement', 'gym'],
  states: ['idle', 'shaking'],
  duration: 520,
  parts: {
    spout: { d: rect(10.5, 2.5, 3, 2.5, 1), origin: O, shaking: { rotate: -12 } },
    lid: { d: rect(7, 5, 10, 3.5, 1), origin: O, shaking: { rotate: -12 } },
    body: { d: 'M 7.5 8.5 L 8.3 19.5 A 1.5 1.5 0 0 0 9.8 21 L 14.2 21 A 1.5 1.5 0 0 0 15.7 19.5 L 16.5 8.5', origin: O, shaking: { rotate: -12 } },
    ball: { d: circle(12, 17.5, 1.6), origin: O, shaking: { d: circle(12, 13.5, 1.6), rotate: -12 } },
    markL: { d: arc(12, 13, 9.5, 165, 195), draw: 0, opacity: 0, shaking: { d: arc(12, 13, 10, 160, 200), draw: 1, opacity: 1 } },
    markR: { d: arc(12, 13, 9.5, -15, 15), draw: 0, opacity: 0, shaking: { d: arc(12, 13, 10, -20, 20), draw: 1, opacity: 1 } },
  },
  loops: {
    shaking: (t) => {
      const s = Math.sin(t / 75);
      const o = Object.fromEntries(BOTTLE.map((k) => [k, { y: 1.1 * s, rotate: 2 * s }]));
      o.ball = { y: -2.2 * s, rotate: 2 * s };
      o.markL = { opacity: 0.75 + 0.25 * Math.sin(t / 75 + 1) };
      o.markR = { opacity: 0.75 + 0.25 * Math.sin(t / 75 + 2) };
      return o;
    },
  },
  transitions: {
    'idle>shaking': {
      ...Object.fromEntries(BOTTLE.map((k) => [k, { span: 0.7, ease: 'outBack' }])),
      ball: { span: 0.55, ease: 'out' },
      markL: { delay: 0.35, span: 0.65, ease: 'out' },
      markR: { delay: 0.35, span: 0.65, ease: 'out' },
    },
    'shaking>idle': {
      markL: { span: 0.35 },
      markR: { span: 0.35 },
      ...Object.fromEntries(BOTTLE.map((k) => [k, { delay: 0.1, span: 0.9, ease: 'spring' }])),
      ball: { delay: 0.15, span: 0.85, ease: 'in' },
    },
  },
}));
