/** @mc-source  Braces: collapsed ↔ expanded — the braces spring apart and the outer dots stretch into two lines of content. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
// Curly brace with its spine at x from y0 to y1; s = 1 opens right (left brace), -1 opens left.
const brace = (x, s, y0, y1) => {
  const X = (dx) => f(x + s * dx);
  const ym = (y0 + y1) / 2;
  return `M ${X(2)} ${y0} C ${X(0.5)} ${y0} ${X(0)} ${y0 + 0.5} ${X(0)} ${y0 + 2} L ${X(0)} ${ym - 1.5} ` +
    `C ${X(0)} ${ym - 0.5} ${X(-0.5)} ${ym} ${X(-1.5)} ${ym} C ${X(-0.5)} ${ym} ${X(0)} ${ym + 0.5} ${X(0)} ${ym + 1.5} ` +
    `L ${X(0)} ${y1 - 2} C ${X(0)} ${y1 - 0.5} ${X(0.5)} ${y1} ${X(2)} ${y1}`;
};
// A dot is a near-zero line so it can stretch into a code line.
const dot = (x, y) => line(x, y, x + 0.01, y);

export default registerMorpCon(defineMorpCon({
  name: 'braces',
  title: 'Braces',
  category: 'developer',
  tier: 'free',
  tags: ['braces', 'json', 'object', 'code', 'curly', 'data'],
  states: ['collapsed', 'expanded'],
  duration: 560,
  parts: {
    left: { d: brace(6, 1, 6, 18), expanded: { d: brace(4.5, 1, 3.5, 20.5) } },
    right: { d: brace(18, -1, 6, 18), expanded: { d: brace(19.5, -1, 3.5, 20.5) } },
    d0: { d: dot(9.5, 12), expanded: { d: line(8.5, 9, 15.5, 9) } },
    d1: { d: dot(12, 12), origin: [12, 12], expanded: { scale: 0, opacity: 0 } },
    d2: { d: dot(14.5, 12), expanded: { d: line(8.5, 15, 12.5, 15) } },
  },
  transitions: {
    'collapsed>expanded': { left: { ease: 'spring' }, right: { ease: 'spring' }, d1: { span: 0.3 }, d0: { delay: 0.2, span: 0.8, ease: 'out' }, d2: { delay: 0.3, span: 0.7, ease: 'out' } },
    'expanded>collapsed': { d0: { span: 0.6 }, d2: { span: 0.6 }, d1: { delay: 0.5, span: 0.5, ease: 'outBack' }, left: { delay: 0.2, span: 0.8, ease: 'outBack' }, right: { delay: 0.2, span: 0.8, ease: 'outBack' } },
  },
}));
