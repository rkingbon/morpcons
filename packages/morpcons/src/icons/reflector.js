/** @mc-source  Reflector: folded ↔ open — the twisted, folded disc pops open into a wide circle and a light ray bounces off it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, ellipsePts, line } from '../shapes.js';

const C = [10, 12];
const FOLDED = blob(ellipsePts(10, 12, 5, 5, 12));
const OPEN = blob(ellipsePts(10, 12, 7.5, 8.5, 12));
const RIM_F = blob(ellipsePts(10, 12, 2.5, 2.5, 12));
const RIM_O = blob(ellipsePts(10, 12, 5, 6, 12));

export default registerMorpCon(defineMorpCon({
  name: 'reflector',
  title: 'Reflector',
  category: 'camera',
  tier: 'paid',
  tags: ['reflector', 'bounce', 'light', 'photo', 'studio'],
  states: ['folded', 'open'],
  duration: 760,
  parts: {
    disc: { d: FOLDED, origin: C, open: { d: OPEN } },
    rim: { d: RIM_F, origin: C, opacity: 0, open: { d: RIM_O, opacity: 0.45 } },
    crease: {
      d: blob([[6.5, 9], [10.5, 10.8], [9.5, 13.2], [13.5, 15]], { closed: false }),
      open: { d: blob([[4, 6], [10, 9], [10, 15], [16, 18]], { closed: false }), opacity: 0 },
    },
    ray: { d: [line(19, 8, 21.5, 6.5), line(19.5, 12, 22, 12), line(19, 16, 21.5, 17.5)].join(' '), origin: C, opacity: 0, x: -3, open: { opacity: 1, x: 0 } },
  },
  timing: { disc: { span: 0.6, ease: 'outBack' }, rim: { span: 0.6, ease: 'outBack' }, crease: { span: 0.4 } },
  transitions: {
    'folded>open': { ray: { delay: 0.5, span: 0.5, ease: 'out' } },
    'open>folded': { ray: { span: 0.35 }, disc: { delay: 0.25, span: 0.75 }, rim: { delay: 0.25, span: 0.75 }, crease: { delay: 0.5, span: 0.5 } },
  },
}));
