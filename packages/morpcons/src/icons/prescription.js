/** @mc-source  Prescription: idle → signed — the Rx mark redraws on the pad and a signature squiggle writes below. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'prescription',
  title: 'Prescription',
  category: 'health',
  tier: 'paid',
  tags: ['prescription', 'rx', 'doctor', 'pharmacy', 'script'],
  states: ['idle', 'signed'],
  duration: 640,
  revert: { signed: 1800 },
  parts: {
    pad: { d: rect(4, 2.5, 16, 19, 2) },
    r: { d: 'M 8 13.5 L 8 6 L 11 6 A 2.25 2.25 0 0 1 11 10.5 L 8 10.5' },
    leg: { d: line(10.5, 10.5, 15, 15) },
    cross: { d: line(15, 11, 11.5, 14.5), origin: [13.25, 12.75] },
    line: { d: line(8, 18, 16, 18), signed: { draw: 0, opacity: 0 } },
    sign: {
      d: blob([[7.5, 18.4], [9, 16.6], [10, 19], [11.8, 16.8], [12.8, 18.8], [14.6, 17], [16.5, 18.2]], { closed: false }),
      draw: 0,
      signed: { draw: 1 },
    },
  },
  transitions: {
    'idle>signed': {
      cross: { span: 0.4, pop: 0.35 },
      line: { delay: 0.25, span: 0.25 },
      sign: { delay: 0.3, span: 0.7, ease: 'linear' },
    },
    'signed>idle': { sign: { span: 0.45 }, line: { delay: 0.4, span: 0.6, ease: 'out' } },
  },
}));
