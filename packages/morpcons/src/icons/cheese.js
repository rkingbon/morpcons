/** @mc-source  Cheese: whole ↔ wedge — a notch opens in the round wheel as a wedge slides out of it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, polar } from '../shapes.js';

const C = [10.5, 13.5];
const R = 8;
// Pie slice: centre point, out to the rim at a0, clockwise round to a1, back to the centre.
const pie = ([cx, cy], a0, a1) => `M ${cx} ${cy} ` + arc(C[0], C[1], R, a0, a1).replace(/^M/, 'L') + ' Z';
const tip = polar(C[0], C[1], R, -30).map((n) => Math.round(n * 1000) / 1000);

export default registerMorpCon(defineMorpCon({
  name: 'cheese',
  title: 'Cheese',
  category: 'food',
  tier: 'paid',
  tags: ['cheese', 'dairy', 'wedge', 'deli', 'slice'],
  states: ['whole', 'wedge'],
  duration: 560,
  parts: {
    // whole: the notch is collapsed to a point on the rim, so the wheel is a plain circle
    wheel: { d: pie(tip, -30, 330), wedge: { d: pie(C, 0, 300) } },
    slice: { d: pie(C, -60, 0), opacity: 0, wedge: { opacity: 1, x: 2.2, y: -1.3 } },
    holeA: { d: circle(6.5, 12, 0.8), fill: 1 },
    holeB: { d: circle(9, 17, 1), fill: 1 },
    holeC: { d: circle(13.5, 16.8, 0.7), fill: 1 },
    holeD: { d: circle(14.9, 11, 0.6), fill: 1, scale: 0, origin: [14.9, 11], wedge: { scale: 1, x: 2.2, y: -1.3 } },
  },
  transitions: {
    'whole>wedge': {
      wheel: { span: 0.7, ease: 'out' },
      slice: { span: 0.75, ease: 'outBack' },
      holeD: { delay: 0.5, span: 0.5, ease: 'outBack' },
    },
    'wedge>whole': {
      holeD: { span: 0.3 },
      slice: { delay: 0.1, span: 0.8, ease: 'inOut' },
      wheel: { delay: 0.2, span: 0.8, ease: 'inOut' },
    },
  },
}));
