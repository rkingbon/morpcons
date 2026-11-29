/** @mc-source  Zoom in ↔ out — the plus's vertical bar turns flat into a minus. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'zoom',
  title: 'Zoom In / Out',
  category: 'navigation',
  tier: 'paid',
  tags: ['zoom', 'zoom in', 'zoom out', 'magnify', 'scale', 'plus', 'minus', 'magnifier'],
  states: ['in', 'out'],
  duration: 420,
  parts: {
    lens: { d: circle(10.5, 10.5, 7), origin: [10.5, 10.5] },
    handle: { d: line(15.5, 15.5, 20.5, 20.5) },
    h: { d: line(7.5, 10.5, 13.5, 10.5), origin: [10.5, 10.5] },
    v: { d: line(10.5, 7.5, 10.5, 13.5), origin: [10.5, 10.5], out: { rotate: 90 } },
  },
  timing: { v: { ease: 'outBack' } },
  transitions: {
    'in>out': { lens: { pop: -0.06 } },
    'out>in': { lens: { pop: 0.06 } },
  },
}));
