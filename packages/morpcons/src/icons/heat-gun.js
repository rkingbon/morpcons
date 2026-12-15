/** @mc-source  Heat Gun: off ↔ on — the gun tilts slightly and wavy heat lines ripple out of the nozzle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, rect } from '../shapes.js';

const PIVOT = [7, 19];
const TILT = -6;
const wave = (y) => `M 17.5 ${y} C 18.3 ${y - 1} 19.2 ${y - 1} 20 ${y} C 20.4 ${y + 0.5} 20.7 ${y + 0.5} 21 ${y}`;
const body = (d) => ({ d, origin: PIVOT, on: { rotate: TILT } });
const heat = (y) => ({ d: wave(y), origin: PIVOT, draw: 0, on: { rotate: TILT, draw: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'heat-gun',
  title: 'Heat Gun',
  category: 'workshop',
  tier: 'paid',
  tags: ['heat gun', 'hot air', 'diy', 'strip paint', 'tool'],
  states: ['off', 'on'],
  duration: 560,
  parts: {
    barrel: body(rect(3, 7, 10.5, 5.5, 2)),
    nozzle: body(rect(13.5, 8, 2.5, 3.5, 0.6)),
    grip: body(poly([5.5, 12.5], [5, 19], [9, 19], [9.5, 12.5])),
    w1: heat(8),
    w2: heat(11.5),
  },
  loops: {
    on: (t) => {
      const p = (t / 500) % 1;
      const q = (p + 0.5) % 1;
      return { w1: { x: 0.8 * p, opacity: Math.sin(Math.PI * p) * 0.6 + 0.4 }, w2: { x: 0.8 * q, opacity: Math.sin(Math.PI * q) * 0.6 + 0.4 } };
    },
  },
  transitions: {
    'off>on': {
      barrel: { span: 0.5, ease: 'outBack' },
      nozzle: { span: 0.5, ease: 'outBack' },
      grip: { span: 0.5, ease: 'outBack' },
      w1: { delay: 0.3, span: 0.6, ease: 'out' },
      w2: { delay: 0.4, span: 0.6, ease: 'out' },
    },
    'on>off': {
      w1: { span: 0.4 },
      w2: { span: 0.4 },
      barrel: { delay: 0.2, span: 0.6 },
      nozzle: { delay: 0.2, span: 0.6 },
      grip: { delay: 0.2, span: 0.6 },
    },
  },
}));
