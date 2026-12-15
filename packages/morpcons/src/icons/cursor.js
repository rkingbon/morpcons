/** @mc-source  Cursor: idle ↔ clicking — the arrow dips down and click rays spring out around its tip. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polar, polygon } from '../shapes.js';

// Kite-shaped arrow pointer with its tip at (x, y) and length L.
const pointer = (x, y, L) => polygon([x, y], [x + L, y + L * 0.4], [x + L * 0.55, y + L * 0.55], [x + L * 0.4, y + L]);

const T = [9, 9]; // tip while clicking
const rays = {};
[135, 180, 225, 270, 315].forEach((a, i) => {
  const [x1, y1] = polar(T[0], T[1], 2.5, a);
  const [x2, y2] = polar(T[0], T[1], 3, a);
  const [x3, y3] = polar(T[0], T[1], 4, a);
  const [x4, y4] = polar(T[0], T[1], 6, a);
  rays[`r${i}`] = { d: line(x1, y1, x2, y2), opacity: 0, clicking: { d: line(x3, y3, x4, y4), opacity: 1 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'cursor',
  title: 'Cursor',
  category: 'cursors',
  tier: 'free',
  tags: ['cursor', 'pointer', 'arrow', 'mouse', 'click', 'select'],
  states: ['idle', 'clicking'],
  duration: 460,
  revert: { clicking: 1400 },
  parts: {
    pointer: { d: pointer(4.5, 4.5, 15), origin: T, clicking: { d: pointer(T[0], T[1], 11.5), fill: 1 } },
    ...rays,
  },
  transitions: {
    'idle>clicking': {
      pointer: { span: 0.55, ease: 'out', pop: 0.08 },
      ...Object.fromEntries(Object.keys(rays).map((k, i) => [k, { delay: 0.3 + i * 0.04, span: 0.5, ease: 'outBack' }])),
    },
    'clicking>idle': {
      ...Object.fromEntries(Object.keys(rays).map((k) => [k, { span: 0.4 }])),
      pointer: { delay: 0.15, span: 0.85, ease: 'inOut' },
    },
  },
}));
