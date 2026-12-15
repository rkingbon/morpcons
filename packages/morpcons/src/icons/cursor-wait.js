/** @mc-source  Busy Cursor: idle ↔ busy — the arrow steps aside and a spinner ring appears at its tail. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, polygon } from '../shapes.js';

const pointer = (x, y, L) => polygon([x, y], [x + L, y + L * 0.4], [x + L * 0.55, y + L * 0.55], [x + L * 0.4, y + L]);

const C = [17, 17];

export default registerMorpCon(defineMorpCon({
  name: 'cursor-wait',
  title: 'Busy Cursor',
  category: 'cursors',
  tier: 'paid',
  tags: ['busy', 'wait', 'loading', 'cursor', 'progress', 'working'],
  states: ['idle', 'busy'],
  duration: 520,
  parts: {
    pointer: { d: pointer(4.5, 4.5, 15), busy: { d: pointer(3, 3, 12) } },
    ring: { d: arc(C[0], C[1], 3.5, -90, 270), origin: C, draw: 0, opacity: 0, busy: { draw: 0.7, opacity: 1, rotate: 90 } },
  },
  loops: {
    busy: (t) => ({ ring: { rotate: t * 0.4 } }),
  },
  transitions: {
    'idle>busy': { pointer: { span: 0.5, ease: 'out' }, ring: { delay: 0.35, span: 0.65, ease: 'out' } },
    'busy>idle': { ring: { span: 0.4 }, pointer: { delay: 0.25, span: 0.75 } },
  },
}));
