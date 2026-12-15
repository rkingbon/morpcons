/** @mc-source  Laser Pointer: off ↔ on — the pointer recoils a touch, a dotted beam runs out of the tip and the spot lights up and pulses. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'laser-pointer',
  title: 'Laser Pointer',
  category: 'cursors',
  tier: 'paid',
  tags: ['laser', 'pointer', 'presentation', 'highlight', 'present', 'beam'],
  states: ['off', 'on'],
  duration: 520,
  parts: {
    pen: { d: rect(3, 14, 10, 4, 2), origin: [8, 16], rotate: -45, on: { x: -0.4, y: 0.4 } },
    b1: { d: circle(13.8, 10.2, 0.6), fill: 1, opacity: 0, on: { opacity: 1 } },
    b2: { d: circle(15.8, 8.2, 0.6), fill: 1, opacity: 0, on: { opacity: 1 } },
    spot: { d: circle(19.25, 4.75, 1.6), origin: [19.25, 4.75], on: { d: circle(19.25, 4.75, 1.6), fill: 1 } },
  },
  transitions: {
    'off>on': {
        b1: { delay: 0.2, span: 0.25 },
      b2: { delay: 0.35, span: 0.25 },
      spot: { delay: 0.5, span: 0.5, ease: 'out', pop: 0.2 },
    },
    'on>off': {
      spot: { span: 0.5 },
      b2: { delay: 0.2, span: 0.3 },
      b1: { delay: 0.35, span: 0.3 },
      },
  },
  loops: {
    on: (t) => {
      const p = 0.5 + 0.5 * Math.sin((t / 1300) * Math.PI * 2);
      return { spot: { scale: 0.9 + 0.1 * p } };
    },
  },
}));
