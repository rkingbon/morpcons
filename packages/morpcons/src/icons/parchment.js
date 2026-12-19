/** @mc-source  Parchment: rolled ↔ unrolled — the tied roll splits, the sheet unfurls downward and text lines draw in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const cap = (y) => rect(3, y, 18, 4, 2);
const sides = (a, b) => `M 5 ${a} L 5 ${b} M 19 ${a} L 19 ${b}`;
const lineIn = { draw: 0, unrolled: { draw: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'parchment',
  title: 'Parchment',
  category: 'documents',
  tier: 'paid',
  tags: ['parchment', 'scroll', 'document', 'old', 'letter', 'charter'],
  states: ['rolled', 'unrolled'],
  duration: 680,
  parts: {
    top: { d: cap(8), unrolled: { d: cap(2) } },
    bottom: { d: cap(8), unrolled: { d: cap(18) } },
    sides: { d: sides(12, 12), opacity: 0, unrolled: { d: sides(6, 18), opacity: 1 } },
    tie: { d: poly([10, 18], [12, 12], [14, 18]), origin: [12, 12], unrolled: { opacity: 0, scale: 0.3 } },
    l1: { d: line(8.5, 9.5, 15.5, 9.5), ...lineIn },
    l2: { d: line(8.5, 12.5, 15.5, 12.5), ...lineIn },
    l3: { d: line(8.5, 15.5, 13, 15.5), ...lineIn },
  },
  transitions: {
    'rolled>unrolled': {
      tie: { span: 0.3 },
      top: { delay: 0.1, span: 0.6, ease: 'outBack' },
      bottom: { delay: 0.1, span: 0.6, ease: 'outBack' },
      sides: { delay: 0.1, span: 0.6, ease: 'outBack' },
      l1: { delay: 0.55, span: 0.25, ease: 'linear' },
      l2: { delay: 0.65, span: 0.25, ease: 'linear' },
      l3: { delay: 0.75, span: 0.25, ease: 'linear' },
    },
    'unrolled>rolled': {
      l1: { span: 0.3 }, l2: { span: 0.3 }, l3: { span: 0.3 },
      top: { delay: 0.2, span: 0.6 }, bottom: { delay: 0.2, span: 0.6 }, sides: { delay: 0.2, span: 0.6 },
      tie: { delay: 0.7, span: 0.3, ease: 'outBack' },
    },
  },
}));
