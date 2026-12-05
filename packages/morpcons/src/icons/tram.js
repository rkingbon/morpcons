/** @mc-source  Tram: idle ↔ moving — the front-view tram sways along its rails and the pantograph sparks against the overhead wire. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect, sparkle } from '../shapes.js';

const O = [12, 21];
const CAR = ['body', 'win', 'mid', 'lampL', 'lampR', 'panto'];

export default registerMorpCon(defineMorpCon({
  name: 'tram',
  title: 'Tram',
  category: 'vehicles',
  tier: 'paid',
  tags: ['tram', 'streetcar', 'trolley', 'light', 'rail'],
  states: ['idle', 'moving'],
  duration: 600,
  parts: {
    wire: { d: line(3, 3, 21, 3) },
    panto: { d: poly([9.5, 8], [12, 5.5], [10.5, 3]), origin: O },
    body: { d: rect(5, 8, 14, 11, 2.5), origin: O },
    win: { d: line(5, 12.5, 19, 12.5), origin: O },
    mid: { d: line(12, 8, 12, 12.5), origin: O },
    lampL: { d: circle(8.5, 15.75, 1), fill: 1, origin: O },
    lampR: { d: circle(15.5, 15.75, 1), fill: 1, origin: O },
    railL: { d: line(8, 20, 6.5, 21.5) },
    railR: { d: line(16, 20, 17.5, 21.5) },
    spark: { d: sparkle(10.5, 3, 2.4, 0.6), origin: [10.5, 3], fill: 1, scale: 0.2, opacity: 0, moving: { scale: 1, opacity: 1 } },
  },
  loops: {
    moving: (t) => {
      const r = { rotate: 1.4 * Math.sin(t / 240) };
      return { ...Object.fromEntries(CAR.map((k) => [k, r])), spark: { scale: 0.6 + 0.4 * Math.abs(Math.sin(t / 90)), rotate: 25 * Math.sin(t / 130) } };
    },
  },
  transitions: {
    'idle>moving': { ...Object.fromEntries(CAR.map((k) => [k, { span: 0.8, wiggle: 2.5 }])), spark: { delay: 0.3, span: 0.7, ease: 'outBack' } },
    'moving>idle': { spark: { span: 0.35 } },
  },
}));
