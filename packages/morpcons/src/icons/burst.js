/** @mc-source  Burst: single ↔ burst — the photo slides forward as two more frames stack out behind it in quick sequence. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, rect } from '../shapes.js';

const hide = { opacity: 0, x: 3, y: 3, burst: { opacity: 1, x: 0, y: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'burst',
  title: 'Burst',
  category: 'camera',
  tier: 'paid',
  tags: ['burst', 'continuous', 'shots', 'sequence'],
  states: ['single', 'burst'],
  duration: 620,
  parts: {
    back2: { d: poly([3, 15], [3, 4.5], [14, 4.5]), ...hide },
    back1: { d: poly([5.5, 17.5], [5.5, 7], [16.5, 7]), ...hide },
    photo: { d: rect(3, 5.5, 17, 13, 2.5), burst: { d: rect(8, 9.5, 13.5, 11, 2) } },
    lens: { d: circle(11.5, 12, 3), burst: { d: circle(14.75, 15, 2.4) } },
  },
  timing: {
    photo: { span: 0.5, ease: 'out' },
    lens: { span: 0.5, ease: 'out' },
    back1: { delay: 0.3, span: 0.4, ease: 'out' },
    back2: { delay: 0.5, span: 0.4, ease: 'out' },
  },
  transitions: {
    'burst>single': {
      back2: { delay: 0, span: 0.4, ease: 'inOut' },
      back1: { delay: 0.15, span: 0.4, ease: 'inOut' },
      photo: { delay: 0.4, span: 0.6, ease: 'inOut' },
      lens: { delay: 0.4, span: 0.6, ease: 'inOut' },
    },
  },
}));
