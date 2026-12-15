/** @mc-source  Hide Cursor: visible ↔ hidden — the arrow pointer erases stroke by stroke until only a faint dot is left at its tip. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

// Kite-shaped arrow pointer split in two halves, tip at (x, y), length L.
const T = [5, 5];
const L = 14;
const left = poly([T[0] + L * 0.55, T[1] + L * 0.55], [T[0] + L * 0.4, T[1] + L], T);
const right = poly(T, [T[0] + L, T[1] + L * 0.4], [T[0] + L * 0.55, T[1] + L * 0.55]);

export default registerMorpCon(defineMorpCon({
  name: 'cursor-hide',
  title: 'Hide Cursor',
  category: 'cursors',
  tier: 'paid',
  tags: ['hide cursor', 'invisible', 'idle', 'pointer', 'hidden', 'mouse'],
  states: ['visible', 'hidden'],
  duration: 620,
  parts: {
    right: { d: right, hidden: { draw: 0 } },
    left: { d: left, hidden: { draw: 0 } },
    dot: { d: circle(T[0], T[1], 0.2), opacity: 0, hidden: { opacity: 0.4 } },
  },
  transitions: {
    'visible>hidden': {
      left: { span: 0.5, ease: 'inOut' },
      right: { delay: 0.35, span: 0.5, ease: 'inOut' },
      dot: { delay: 0.7, span: 0.3 },
    },
    'hidden>visible': {
      dot: { span: 0.2 },
      right: { span: 0.5, ease: 'inOut' },
      left: { delay: 0.35, span: 0.5, ease: 'inOut' },
    },
  },
}));
