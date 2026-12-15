/** @mc-source  Double Click: idle ↔ double-clicked — the arrow dips and two ripples spread one after the other. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, polygon } from '../shapes.js';

const pointer = (x, y, L) => polygon([x, y], [x + L, y + L * 0.4], [x + L * 0.55, y + L * 0.55], [x + L * 0.4, y + L]);

const T = [9.5, 9.5];

export default registerMorpCon(defineMorpCon({
  name: 'double-click',
  title: 'Double Click',
  category: 'cursors',
  tier: 'paid',
  tags: ['double click', 'open', 'click', 'mouse', 'activate', 'twice'],
  states: ['idle', 'double-clicked'],
  duration: 600,
  revert: { 'double-clicked': 1500 },
  parts: {
    pointer: { d: pointer(4.5, 4.5, 15), origin: T, 'double-clicked': { d: pointer(T[0], T[1], 11), fill: 1 } },
    near: { d: arc(T[0], T[1], 1.5, 185, 265), opacity: 0, 'double-clicked': { d: arc(T[0], T[1], 3.5, 185, 265), opacity: 1 } },
    far: { d: arc(T[0], T[1], 3.5, 185, 265), opacity: 0, 'double-clicked': { d: arc(T[0], T[1], 6.5, 185, 265), opacity: 1 } },
  },
  transitions: {
    'idle>double-clicked': {
      pointer: { span: 0.45, ease: 'out' },
      near: { delay: 0.3, span: 0.4, ease: 'out' },
      far: { delay: 0.5, span: 0.5, ease: 'outBack' },
    },
    'double-clicked>idle': {
      far: { span: 0.35 },
      near: { delay: 0.1, span: 0.35 },
      pointer: { delay: 0.25, span: 0.75 },
    },
  },
}));
