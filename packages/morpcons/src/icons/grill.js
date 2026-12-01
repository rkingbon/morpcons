/** @mc-source  Grill: off ↔ on — flames lick up under the grate and smoke curls rise above it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

const flame = (x, h) => ({
  d: blob([[x, 15.8], [x + 0.9, 15.8 - h / 2], [x, 15.8 - h]], { closed: false }),
  draw: 0, scale: 0.4, origin: [x, 15.8], on: { draw: 1, scale: 1 },
});
const smoke = (x) => ({
  d: blob([[x, 8], [x + 0.9, 6.6], [x, 5.2], [x + 0.9, 3.8]], { closed: false }),
  draw: 0, y: 1.5, on: { draw: 1, y: 0 },
});

export default registerMorpCon(defineMorpCon({
  name: 'grill',
  title: 'Grill',
  category: 'food',
  tier: 'paid',
  tags: ['grill', 'bbq', 'barbecue', 'cookout', 'flame'],
  states: ['off', 'on'],
  duration: 620,
  parts: {
    grate: { d: line(3, 10.5, 21, 10.5) },
    bowl: { d: 'M 4.5 10.5 A 7.5 7.5 0 0 0 19.5 10.5' },
    legL: { d: line(8, 16.8, 6.5, 21.5) },
    legR: { d: line(16, 16.8, 17.5, 21.5) },
    f0: flame(8.5, 2.6),
    f1: flame(12, 3.2),
    f2: flame(15.5, 2.6),
    s0: smoke(9),
    s1: smoke(13.5),
  },
  loops: {
    on: (t) => ({
      f0: { scale: 1 + Math.sin(t / 110) * 0.12 },
      f1: { scale: 1 + Math.sin(t / 110 + 2.1) * 0.12 },
      f2: { scale: 1 + Math.sin(t / 110 + 4.2) * 0.12 },
    }),
  },
  transitions: {
    'off>on': {
      f1: { span: 0.5, ease: 'outBack' },
      f0: { delay: 0.1, span: 0.5, ease: 'outBack' },
      f2: { delay: 0.18, span: 0.5, ease: 'outBack' },
      s0: { delay: 0.4, span: 0.6, ease: 'out' },
      s1: { delay: 0.5, span: 0.5, ease: 'out' },
    },
    'on>off': {
      s0: { span: 0.4 },
      s1: { span: 0.4 },
      f0: { delay: 0.2, span: 0.5 },
      f1: { delay: 0.25, span: 0.5 },
      f2: { delay: 0.3, span: 0.5 },
    },
  },
}));
