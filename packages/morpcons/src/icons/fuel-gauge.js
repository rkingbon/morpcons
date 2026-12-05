/** @mc-source  Fuel Gauge: empty → half → full — the needle sweeps from E across the dial to F and the fuel drop fills. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, blob, circle, line } from '../shapes.js';

const O = [12, 14];

export default registerMorpCon(defineMorpCon({
  name: 'fuel-gauge',
  title: 'Fuel Gauge',
  category: 'vehicles',
  tier: 'paid',
  tags: ['fuel', 'gauge', 'tank', 'level', 'gas'],
  states: ['empty', 'half', 'full'],
  duration: 620,
  parts: {
    dial: { d: arc(12, 14, 9, 180, 360) },
    tickE: { d: line(3, 14, 5.5, 14) },
    tickM: { d: line(12, 5, 12, 7.5) },
    tickF: { d: line(18.5, 14, 21, 14) },
    needle: { d: line(12, 14, 12, 8.5), origin: O, rotate: -68, half: { rotate: 0 }, full: { rotate: 68 } },
    hub: { d: circle(12, 14, 1.2), fill: 1 },
    drop: { d: blob([[12, 16.8, 0], [13.7, 19.6], [12, 21.2], [10.3, 19.6]]), origin: [12, 20], fill: 0, half: { fill: 0 }, full: { fill: 1 } },
  },
  transitions: {
    'empty>half': { needle: { ease: 'outBack' } },
    'half>full': { needle: { ease: 'outBack' }, drop: { delay: 0.5, span: 0.5, pop: 0.25 } },
    'full>empty': { needle: { ease: 'inOut' }, drop: { span: 0.5 }, dial: { delay: 0.75, span: 0.25, shake: 0.5 } },
    'full>half': { needle: { ease: 'out' }, drop: { span: 0.5 } },
    'half>empty': { needle: { ease: 'out' }, tickE: { delay: 0.7, span: 0.3, shake: 0.6 } },
  },
}));
