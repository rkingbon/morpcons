/** @mc-source  Ellipse: circle ↔ ellipse — the circle stretches sideways into an oval while its centre dot splits into two foci that slide apart. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
const oval = (cx, cy, rx, ry) =>
  `M ${f(cx - rx)} ${cy} A ${f(rx)} ${f(ry)} 0 0 1 ${f(cx + rx)} ${cy} A ${f(rx)} ${f(ry)} 0 0 1 ${f(cx - rx)} ${cy}`;
const FOC = Math.sqrt(10 * 10 - 6.5 * 6.5);

export default registerMorpCon(defineMorpCon({
  name: 'ellipse',
  title: 'Ellipse',
  category: 'geometry',
  tier: 'paid',
  tags: ['ellipse', 'oval', 'orbit', 'shape', 'stretch'],
  states: ['circle', 'ellipse'],
  duration: 600,
  parts: {
    outline: { d: oval(12, 12, 8.5, 8.5), ellipse: { d: oval(12, 12, 10, 6.5) } },
    f1: { d: circle(12, 12, 0.6), fill: 1, ellipse: { x: -FOC * 0.75 } },
    f2: { d: circle(12, 12, 0.6), fill: 1, ellipse: { x: FOC * 0.75 } },
  },
  timing: {
    outline: { span: 0.8, ease: 'outBack' },
    f1: { delay: 0.15, span: 0.85, ease: 'spring' },
    f2: { delay: 0.15, span: 0.85, ease: 'spring' },
  },
}));
