/** @mc-source  Eye Tracking: idle ↔ tracking — the scan brackets close in and the pupil glances up toward the corner, then keeps following the gaze. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const eye = 'M 5 12 C 6.8 8.8 9.2 7.2 12 7.2 C 14.8 7.2 17.2 8.8 19 12 C 17.2 15.2 14.8 16.8 12 16.8 C 9.2 16.8 6.8 15.2 5 12 Z';
const corner = (x, y, sx, sy, k = 0) => poly([x + sx * k, y + sy * (4 + k)], [x + sx * k, y + sy * k], [x + sx * (4 + k), y + sy * k]);

export default registerMorpCon(defineMorpCon({
  name: 'eye-tracking',
  title: 'Eye Tracking',
  category: 'inclusive',
  tier: 'paid',
  tags: ['eye tracking', 'gaze', 'eye control', 'assistive', 'input', 'vision'],
  states: ['idle', 'tracking'],
  duration: 520,
  parts: {
    eye: { d: eye },
    pupil: { d: circle(12, 12, 2.4), fill: 0, tracking: { d: circle(14, 11, 2.4), fill: 1 } },
    tl: { d: corner(2.5, 2.5, 1, 1), tracking: { d: corner(2.5, 2.5, 1, 1, 0.8) } },
    tr: { d: corner(21.5, 2.5, -1, 1), tracking: { d: corner(21.5, 2.5, -1, 1, 0.8) } },
    bl: { d: corner(2.5, 21.5, 1, -1), tracking: { d: corner(2.5, 21.5, 1, -1, 0.8) } },
    br: { d: corner(21.5, 21.5, -1, -1), tracking: { d: corner(21.5, 21.5, -1, -1, 0.8) } },
  },
  transitions: {
    'idle>tracking': {
      tl: { span: 0.5, ease: 'out' }, tr: { span: 0.5, ease: 'out' }, bl: { span: 0.5, ease: 'out' }, br: { span: 0.5, ease: 'out' },
      pupil: { delay: 0.25, span: 0.75, ease: 'outBack' },
    },
    'tracking>idle': { pupil: { span: 0.7 }, tl: { delay: 0.3, span: 0.7 }, tr: { delay: 0.3, span: 0.7 }, bl: { delay: 0.3, span: 0.7 }, br: { delay: 0.3, span: 0.7 } },
  },
  loops: {
    tracking: (t) => {
      const a = t / 900;
      return { pupil: { x: -2 * (1 - Math.cos(a)) * 0.9, y: 0.9 * Math.sin(a * 1.7) } };
    },
  },
}));
