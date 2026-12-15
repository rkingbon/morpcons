/** @mc-source  Empty Set: set ↔ empty — the dots inside the ring fade out and a diagonal slash draws through it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const dot = (cx, cy, i) => ({ d: circle(cx, cy, 1.1), fill: 1, origin: [cx, cy], empty: { opacity: 0, scale: 0.2, y: 2 } });

export default registerMorpCon(defineMorpCon({
  name: 'empty-set',
  title: 'Empty Set',
  category: 'math',
  tier: 'paid',
  tags: ['empty set', 'null', 'none', 'zero', 'set theory'],
  states: ['set', 'empty'],
  duration: 640,
  parts: {
    ring: { d: circle(12, 12, 7), origin: [12, 12], empty: { scale: 0.92 } },
    a: dot(9.5, 10, 0),
    b: dot(14.5, 10.5, 1),
    c: dot(11.5, 14.5, 2),
    slash: { d: line(18.5, 3, 5.5, 21), draw: 0, empty: { draw: 1 } },
  },
  timing: {
    a: { span: 0.4, ease: 'in' },
    b: { delay: 0.08, span: 0.4, ease: 'in' },
    c: { delay: 0.16, span: 0.4, ease: 'in' },
    ring: { delay: 0.3, span: 0.6, ease: 'outBack' },
    slash: { delay: 0.35, span: 0.65, ease: 'out' },
  },
  transitions: {
    'empty>set': { slash: { delay: 0, span: 0.45, ease: 'in' }, ring: { delay: 0, span: 0.6 }, a: { delay: 0.35, span: 0.55, ease: 'outBack' }, b: { delay: 0.42, span: 0.55, ease: 'outBack' }, c: { delay: 0.45, span: 0.55, ease: 'outBack' } },
  },
}));
