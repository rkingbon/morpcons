/** @mc-source  Remove File: idle ↔ removed — the minus badge pops on the corner while the page shrinks and fades behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

// The standard file page scaled by s around (11, 20); morphs by numbers so the mask stays put.
const S = (s, x, y) => `${11 + (x - 11) * s} ${20 + (y - 20) * s}`;
const PAGE = (s) =>
  `M ${S(s, 14, 3)} L ${S(s, 7, 3)} A ${2 * s} ${2 * s} 0 0 0 ${S(s, 5, 5)} L ${S(s, 5, 19)} A ${2 * s} ${2 * s} 0 0 0 ${S(s, 7, 21)} L ${S(s, 17, 21)} A ${2 * s} ${2 * s} 0 0 0 ${S(s, 19, 19)} L ${S(s, 19, 8)} Z`;
const FOLD = (s) => `M ${S(s, 14, 3)} L ${S(s, 14, 6.5)} A ${1.5 * s} ${1.5 * s} 0 0 0 ${S(s, 15.5, 8)} L ${S(s, 19, 8)}`;
const BADGE = circle(17, 17, 4);

export default registerMorpCon(defineMorpCon({
  name: 'file-remove',
  title: 'Remove File',
  category: 'documents',
  tier: 'paid',
  tags: ['remove file', 'delete', 'minus', 'discard', 'unlink'],
  states: ['idle', 'removed'],
  duration: 520,
  parts: {
    m: { role: 'mask', d: BADGE, fill: 1, maskWidth: 2.4 },
    page: { d: PAGE(1), mask: 'm', removed: { d: PAGE(0.82), opacity: 0.4 } },
    fold: { d: FOLD(1), mask: 'm', removed: { d: FOLD(0.82), opacity: 0.4 } },
    badge: { d: BADGE, origin: [17, 17] },
    minus: { d: line(15, 17, 19, 17), origin: [17, 17] },
  },
  timing: { page: { delay: 0.25, span: 0.75 }, fold: { delay: 0.25, span: 0.75 } },
  transitions: { 'idle>removed': { badge: { pop: 0.15, span: 0.5 }, minus: { pop: 0.15, span: 0.5 } } },
}));
