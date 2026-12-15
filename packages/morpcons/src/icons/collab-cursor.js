/** @mc-source  Collaborator Cursor: idle ↔ following — the pointer glides along a curve, its name tag trailing a beat behind, leaving a short path. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, polygon, rect } from '../shapes.js';

const S = 0.66;
const ptr = (x, y) => polygon([x, y], [x + 16 * S, y + 6.5 * S], [x + 9.5 * S, y + 9.5 * S], [x + 6.5 * S, y + 16 * S]);

export default registerMorpCon(defineMorpCon({
  name: 'collab-cursor',
  title: 'Collaborator Cursor',
  category: 'cursors',
  tier: 'paid',
  tags: ['collaboration', 'multiplayer', 'cursor', 'live', 'presence', 'coworker'],
  states: ['idle', 'following'],
  duration: 620,
  parts: {
    trail: {
      d: blob([[3, 20.5], [3.5, 14.5], [6, 10]], { closed: false }),
      draw: 0,
      opacity: 0,
      following: { draw: 1, opacity: 1 },
    },
    pointer: { d: ptr(4, 4), fill: 1, following: { d: ptr(7.5, 3.5) } },
    tag: { d: rect(11, 15, 7, 4, 2), fill: 1, following: { d: rect(14, 17, 7, 4, 2) } },
  },
  transitions: {
    'idle>following': {
      pointer: { span: 0.75, ease: 'inOut' },
      tag: { delay: 0.2, span: 0.8, ease: 'inOut' },
      trail: { delay: 0.1, span: 0.8, ease: 'out' },
    },
    'following>idle': {
      trail: { span: 0.4 },
      pointer: { span: 0.75, ease: 'inOut' },
      tag: { delay: 0.2, span: 0.8, ease: 'inOut' },
    },
  },
  loops: {
    following: (t) => {
      const p = (t / 2400) * Math.PI * 2;
      return {
        pointer: { x: Math.sin(p) * 0.5, y: Math.sin(p * 2) * 0.35 },
        tag: { x: Math.sin(p - 0.6) * 0.5, y: Math.sin(p * 2 - 1.2) * 0.35 },
      };
    },
  },
}));
