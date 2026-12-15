/** @mc-source  Round Number: exact ↔ rounded — the decimal tail of 2.7 drops away, the 2 becomes a 3 and a curved arrow sweeps round it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, circle, poly } from '../shapes.js';

const TWO = 'M 3.5 8.5 C 4 5.5 10 5.5 10 8.8 C 10 11 7.5 12.5 6 14 C 5 15 4 16.5 3.5 18 C 5.8 18 8 18 10.5 18';
const THREE = 'M 3.5 7.5 C 5 5.3 10 5.5 10 8.5 C 10 10.8 7.5 11.5 6.5 11.8 C 9 11.8 10.5 13 10.5 14.8 C 10.5 18.5 5 18.8 3.5 16.5';
const HEAD = [12 + 9 * Math.cos((235 * Math.PI) / 180), 12 + 9 * Math.sin((235 * Math.PI) / 180)];
const drop = { rounded: { y: 5, opacity: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'round',
  title: 'Round Number',
  category: 'math',
  tier: 'paid',
  tags: ['round', 'rounding', 'nearest', 'estimate', 'precision'],
  states: ['exact', 'rounded'],
  duration: 760,
  parts: {
    digit: { d: TWO, origin: [7, 12], rounded: { d: THREE, x: 5, scale: 0.78 } },
    point: { d: circle(13, 18, 0.5), fill: 1, ...drop },
    tail: { d: poly([15.5, 6.5], [20.5, 6.5], [17, 18]), ...drop },
    sweep: { d: arc(12, 12, 9, -40, 235), draw: 0, rounded: { draw: 1 } },
    head: { d: arcHead(12, 12, 9, 235, 2.6), origin: HEAD, opacity: 0, scale: 0.3, rounded: { opacity: 1, scale: 1 } },
  },
  timing: {
    point: { span: 0.35, ease: 'in' },
    tail: { delay: 0.05, span: 0.4, ease: 'in' },
    sweep: { delay: 0.3, span: 0.6, ease: 'inOut' },
    head: { delay: 0.78, span: 0.22, ease: 'outBack' },
    digit: { delay: 0.35, span: 0.55, ease: 'outBack' },
  },
  transitions: {
    'rounded>exact': { head: { delay: 0, span: 0.25, ease: 'in' }, sweep: { delay: 0, span: 0.4, ease: 'in' }, digit: { delay: 0.1, span: 0.5 }, point: { delay: 0.45, span: 0.5, ease: 'out' }, tail: { delay: 0.5, span: 0.5, ease: 'out' } },
  },
}));
