/** @mc-source  Roster: idle ↔ checked — the rows of heads and names slide right and checks tick down the left one by one. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const Y = [5, 12, 19];
const row = (i) => {
  const y = Y[i];
  return {
    [`h${i}`]: { d: circle(5, y, 2), checked: { d: circle(10, y, 2) } },
    [`l${i}`]: { d: line(9.5, y, 21, y), checked: { d: line(14.5, y, 21, y) } },
    [`c${i}`]: { d: poly([2, y], [3.6, y + 1.6], [6.4, y - 1.6]), draw: 0, checked: { draw: 1 } },
  };
};

export default registerMorpCon(defineMorpCon({
  name: 'roster',
  title: 'Roster',
  category: 'people',
  tier: 'paid',
  tags: ['roster', 'team list', 'members', 'attendance list', 'squad', 'directory'],
  states: ['idle', 'checked'],
  duration: 760,
  parts: { ...row(0), ...row(1), ...row(2) },
  timing: {
    h0: { span: 0.4 }, l0: { span: 0.4 }, h1: { span: 0.4 }, l1: { span: 0.4 }, h2: { span: 0.4 }, l2: { span: 0.4 },
    c0: { delay: 0.35, span: 0.3, ease: 'out' },
    c1: { delay: 0.5, span: 0.3, ease: 'out' },
    c2: { delay: 0.65, span: 0.3, ease: 'out' },
  },
  transitions: {
    'checked>idle': {
      c0: { delay: 0, span: 0.35 }, c1: { delay: 0, span: 0.35 }, c2: { delay: 0, span: 0.35 },
      h0: { delay: 0.3, span: 0.6 }, l0: { delay: 0.3, span: 0.6 }, h1: { delay: 0.3, span: 0.6 },
      l1: { delay: 0.3, span: 0.6 }, h2: { delay: 0.3, span: 0.6 }, l2: { delay: 0.3, span: 0.6 },
    },
  },
}));
