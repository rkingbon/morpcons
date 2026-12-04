/** @mc-source  Sports Helmet: off ↔ on — the helmet drops into place and the chin straps swing in and clip at the buckle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const SHELL = ['shell', 'vent1', 'vent2'];

export default registerMorpCon(defineMorpCon({
  name: 'helmet',
  title: 'Sports Helmet',
  category: 'fitness',
  tier: 'paid',
  tags: ['helmet', 'safety', 'cycling', 'skate', 'protection'],
  states: ['off', 'on'],
  duration: 600,
  parts: {
    shell: { d: 'M 3 13 C 3 7.5 7 4 12 4 C 17 4 21 7.5 21 12 L 21 13 Z', y: -1.5, on: { y: 0 } },
    vent1: { d: line(9, 5.5, 10.5, 9), y: -1.5, on: { y: 0 } },
    vent2: { d: line(14, 5.5, 14.5, 9), y: -1.5, on: { y: 0 } },
    strapL: { d: poly([6.5, 13], [7.5, 17]), y: -1.5, on: { d: poly([6.5, 13], [11, 19]), y: 0 } },
    strapR: { d: poly([17.5, 13], [16.5, 17]), y: -1.5, on: { d: poly([17.5, 13], [13, 19]), y: 0 } },
    buckle: { d: circle(12, 19.8, 1.2), fill: 1, scale: 0, origin: [12, 19.8], y: -1.5, on: { scale: 1, y: 0 } },
  },
  transitions: {
    'off>on': {
      ...Object.fromEntries(SHELL.map((k) => [k, { span: 0.5, ease: 'in' }])),
      strapL: { delay: 0.2, span: 0.6, ease: 'out' },
      strapR: { delay: 0.2, span: 0.6, ease: 'out' },
      buckle: { delay: 0.65, span: 0.35, ease: 'outBack' },
    },
    'on>off': {
      buckle: { span: 0.3 },
      strapL: { delay: 0.15, span: 0.6, ease: 'out' },
      strapR: { delay: 0.15, span: 0.6, ease: 'out' },
      ...Object.fromEntries(SHELL.map((k) => [k, { delay: 0.3, span: 0.7, ease: 'outBack' }])),
    },
  },
}));
