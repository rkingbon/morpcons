/** @mc-source  Beach Ball: still ↔ bouncing — the striped ball bounces and spins while its shadow shrinks and grows beneath it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const C = [12, 12.5];
const BALL = ['ball', 'cap', 'stripeL', 'stripeR', 'band'];

export default registerMorpCon(defineMorpCon({
  name: 'beach-ball',
  title: 'Beach Ball',
  category: 'trips',
  tier: 'paid',
  tags: ['beach', 'ball', 'summer', 'play', 'pool'],
  states: ['still', 'bouncing'],
  duration: 520,
  parts: {
    ball: { d: circle(12, 12.5, 6.5), origin: C },
    cap: { d: circle(10, 10.5, 1.4), origin: C },
    stripeL: { d: 'M 11.4 10.4 C 14.5 10 17 11.5 18.4 13.6', origin: C },
    stripeR: { d: 'M 10 11.9 C 9.7 14.5 10 17 10.9 18.9', origin: C },
    band: { d: 'M 8.7 9.8 C 8.2 8.6 7.8 8.2 7.2 7.8', origin: C },
    shadow: { d: line(8.5, 21, 15.5, 21), origin: [12, 21], opacity: 0.6, bouncing: { opacity: 0.6 } },
  },
  loops: {
    bouncing: (t) => {
      const h = Math.abs(Math.sin(t / 230));
      const out = { shadow: { scale: 1 - 0.45 * h, opacity: 1 - 0.4 * h } };
      for (const k of BALL) out[k] = { y: -4 * h, rotate: (t * 0.25) % 360 };
      return out;
    },
  },
  transitions: {
    'still>bouncing': Object.fromEntries(BALL.map((k) => [k, { span: 0.6, hop: 2 }])),
  },
}));
