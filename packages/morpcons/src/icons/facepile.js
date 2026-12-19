/** @mc-source  Avatar Stack: stacked ↔ expanded — three overlapping avatars fan out into a grid and a plus pops into the fourth spot. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const R = 4;
const P = [17, 17];
const pop = { origin: P, opacity: 0, scale: 0.3, rotate: -90, expanded: { opacity: 1, scale: 1, rotate: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'facepile',
  title: 'Avatar Stack',
  category: 'people',
  tier: 'paid',
  tags: ['avatar stack', 'facepile', 'members', 'participants', 'collaborators', 'viewers'],
  states: ['stacked', 'expanded'],
  duration: 680,
  parts: {
    mA: { role: 'mask', d: circle(6, 12, R), fill: 1, maskWidth: 2.4, expanded: { d: circle(7, 7, 3.6) } },
    mB: { role: 'mask', d: circle(12, 12, R), fill: 1, maskWidth: 2.4, expanded: { d: circle(17, 7, 3.6) } },
    a: { d: circle(6, 12, R), expanded: { d: circle(7, 7, 3.6) } },
    b: { d: circle(12, 12, R), mask: 'mA', expanded: { d: circle(17, 7, 3.6) } },
    c: { d: circle(18, 12, R), mask: 'mB', expanded: { d: circle(7, 17, 3.6) } },
    pv: { d: line(17, 14, 17, 20), ...pop },
    ph: { d: line(14, 17, 20, 17), ...pop },
  },
  timing: {
    mA: { span: 0.55 }, mB: { span: 0.55 }, a: { span: 0.55 }, b: { span: 0.55 },
    c: { delay: 0.05, span: 0.55 },
    pv: { delay: 0.45, span: 0.55, ease: 'outBack' },
    ph: { delay: 0.45, span: 0.55, ease: 'outBack' },
  },
  transitions: {
    'expanded>stacked': {
      pv: { delay: 0, span: 0.35, ease: 'in' }, ph: { delay: 0, span: 0.35, ease: 'in' },
      mA: { delay: 0.3, span: 0.7 }, mB: { delay: 0.3, span: 0.7 }, a: { delay: 0.3, span: 0.7 }, b: { delay: 0.3, span: 0.7 }, c: { delay: 0.3, span: 0.7 },
    },
  },
}));
