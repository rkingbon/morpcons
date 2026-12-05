/** @mc-source  VR Headset: off ↔ on — the lenses glow and view lines fan out above the visor. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const visor =
  'M 6 8 L 18 8 C 20.2 8 21.5 9.3 21.5 11.5 L 21.5 15 C 21.5 17.2 20.2 18.5 18 18.5 L 15.6 18.5 L 13.6 16.4 C 12.8 15.6 11.2 15.6 10.4 16.4 L 8.4 18.5 L 6 18.5 C 3.8 18.5 2.5 17.2 2.5 15 L 2.5 11.5 C 2.5 9.3 3.8 8 6 8 Z';
const ray = (x1, y1, x2, y2, x3, y3) => ({ d: line(x1, y1, x1, y1), opacity: 0, on: { d: line(x2, y2, x3, y3), opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'vr-headset',
  title: 'VR Headset',
  category: 'games',
  tier: 'paid',
  tags: ['vr', 'virtual', 'reality', 'headset', 'immersive'],
  states: ['off', 'on'],
  duration: 520,
  parts: {
    visor: { d: visor },
    lensL: { d: circle(7.5, 12.6, 1.9), on: { fill: 1 } },
    lensR: { d: circle(16.5, 12.6, 1.9), on: { fill: 1 } },
    rayL: ray(8.5, 6, 8.5, 5.2, 6.6, 3),
    rayM: ray(12, 6, 12, 5, 12, 2.5),
    rayR: ray(15.5, 6, 15.5, 5.2, 17.4, 3),
  },
  transitions: {
    'off>on': {
      lensL: { span: 0.5, ease: 'out', pop: 0.15 }, lensR: { span: 0.5, ease: 'out', pop: 0.15 },
      rayL: { delay: 0.4, span: 0.5, ease: 'out' }, rayM: { delay: 0.35, span: 0.5, ease: 'out' }, rayR: { delay: 0.45, span: 0.5, ease: 'out' },
    },
    'on>off': { rayL: { span: 0.4 }, rayM: { span: 0.4 }, rayR: { span: 0.4 }, lensL: { delay: 0.3, span: 0.7 }, lensR: { delay: 0.3, span: 0.7 } },
  },
}));
