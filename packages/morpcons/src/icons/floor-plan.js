/** @mc-source  Floor Plan: outline ↔ measured — the plan steps back and dimension lines with end ticks draw along its walls. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, rect } from '../shapes.js';

// Plan in unit coordinates, placed into a square box [x0, y0, size].
const BIG = [3, 3, 18];
const SMALL = [7.5, 7.5, 13.5];
const P = ([x0, y0, s], u, v) => [x0 + u * s, y0 + v * s];
const outer = ([x0, y0, s]) => rect(x0, y0, s, s, 1);
const wallV = (b) => poly(P(b, 0.55, 0), P(b, 0.55, 0.38));
const wallH = (b) => poly(P(b, 0, 0.6), P(b, 0.3, 0.6));
const wallR = (b) => poly(P(b, 0.55, 0.6), P(b, 1, 0.6));

const dim = { draw: 0, opacity: 0, measured: { draw: 1, opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'floor-plan',
  title: 'Floor Plan',
  category: 'architecture',
  tier: 'paid',
  tags: ['floor', 'plan', 'layout', 'rooms', 'measure', 'architect'],
  states: ['outline', 'measured'],
  duration: 620,
  parts: {
    outer: { d: outer(BIG), measured: { d: outer(SMALL) } },
    wallV: { d: wallV(BIG), measured: { d: wallV(SMALL) } },
    wallH: { d: wallH(BIG), measured: { d: wallH(SMALL) } },
    wallR: { d: wallR(BIG), measured: { d: wallR(SMALL) } },
    dimTop: { d: 'M 7.5 2.5 L 7.5 5 M 7.5 3.75 L 21 3.75 M 21 2.5 L 21 5', ...dim },
    dimLeft: { d: 'M 2.5 7.5 L 5 7.5 M 3.75 7.5 L 3.75 21 M 2.5 21 L 5 21', ...dim },
  },
  transitions: {
    'outline>measured': {
      outer: { span: 0.5 },
      wallV: { span: 0.5 },
      wallH: { span: 0.5 },
      wallR: { span: 0.5 },
      dimTop: { delay: 0.4, span: 0.6, ease: 'out' },
      dimLeft: { delay: 0.5, span: 0.5, ease: 'out' },
    },
    'measured>outline': {
      dimTop: { span: 0.4 },
      dimLeft: { span: 0.4 },
      outer: { delay: 0.35, span: 0.65 },
      wallV: { delay: 0.35, span: 0.65 },
      wallH: { delay: 0.35, span: 0.65 },
      wallR: { delay: 0.35, span: 0.65 },
    },
  },
}));
