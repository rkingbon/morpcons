/** @mc-source  Not Allowed: allowed ↔ blocked — the arrow steps aside and a no-entry badge draws in beside it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar, polygon } from '../shapes.js';

const pointer = (x, y, L) => polygon([x, y], [x + L, y + L * 0.4], [x + L * 0.55, y + L * 0.55], [x + L * 0.4, y + L]);

const C = [17, 17];
const R = 4;
const [s1x, s1y] = polar(C[0], C[1], R, 225);
const [s2x, s2y] = polar(C[0], C[1], R, 45);

export default registerMorpCon(defineMorpCon({
  name: 'not-allowed',
  title: 'Not Allowed',
  category: 'cursors',
  tier: 'paid',
  tags: ['not allowed', 'blocked', 'disabled', 'forbidden', 'no', 'cursor'],
  states: ['allowed', 'blocked'],
  duration: 540,
  parts: {
    pointer: { d: pointer(4.5, 4.5, 15), blocked: { d: pointer(3, 3, 12) } },
    badge: { d: circle(C[0], C[1], 1), opacity: 0, blocked: { d: circle(C[0], C[1], R), opacity: 1 } },
    slash: { d: line(s1x, s1y, s2x, s2y), draw: 0, blocked: { draw: 1 } },
  },
  transitions: {
    'allowed>blocked': {
      pointer: { span: 0.5, ease: 'out' },
      badge: { delay: 0.3, span: 0.5, ease: 'outBack' },
      slash: { delay: 0.65, span: 0.35, ease: 'out' },
    },
    'blocked>allowed': {
      slash: { span: 0.3 },
      badge: { delay: 0.1, span: 0.45, ease: 'in' },
      pointer: { delay: 0.3, span: 0.7 },
    },
  },
}));
