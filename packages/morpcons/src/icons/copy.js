/** @mc-source  Copy → Copied */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'copy',
  title: 'Copy',
  category: 'actions',
  tier: 'free',
  tags: ['copy', 'clipboard', 'duplicate', 'copied', 'done', 'check'],
  states: ['idle', 'done'],
  revert: { done: 1600 },
  duration: 520,
  parts: {
    back: {
      d: 'M 5 15 L 5 7 A 2 2 0 0 1 7 5 L 15 5',
      done: { x: 3, y: 3, opacity: 0 },
    },
    front: {
      d: rect(9, 9, 11, 11, 2),
      origin: [14.5, 14.5],
      done: { d: rect(5, 5, 14, 14, 7), opacity: 0, scale: 0.85 },
    },
    check: {
      d: poly([6, 12.5], [10, 16.5], [18.5, 8]),
      draw: 0,
      done: { draw: 1 },
    },
  },
  transitions: {
    'idle>done': {
      back: { span: 0.45 },
      front: { span: 0.55 },
      check: { delay: 0.3, span: 0.7, ease: 'out', pop: 0.12 },
    },
    'done>idle': {
      check: { span: 0.4 },
      back: { delay: 0.25, span: 0.75 },
      front: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
  },
}));
