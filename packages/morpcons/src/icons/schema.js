/** @mc-source  Schema: collapsed ↔ expanded — one table splits into three linked tables and the relation lines draw in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const big = rect(4, 4, 16, 16, 2.5);

export default registerMorpCon(defineMorpCon({
  name: 'schema',
  title: 'Schema',
  category: 'developer',
  tier: 'paid',
  tags: ['schema', 'erd', 'tables', 'relations', 'model', 'database'],
  states: ['collapsed', 'expanded'],
  duration: 560,
  parts: {
    header: { d: line(4, 9.5, 20, 9.5), expanded: { d: line(6.5, 6, 6.5, 6), opacity: 0 } },
    a: { d: big, expanded: { d: rect(3, 3, 7, 6, 1.5) } },
    b: { d: big, expanded: { d: rect(14, 9, 7, 6, 1.5) } },
    c: { d: big, expanded: { d: rect(3, 15, 7, 6, 1.5) } },
    links: { d: 'M 10 6 L 12 6 L 12 18 L 10 18 M 12 12 L 14 12', draw: 0, expanded: { draw: 1 } },
  },
  transitions: {
    'collapsed>expanded': { header: { span: 0.35 }, a: { span: 0.7, ease: 'inOut' }, b: { delay: 0.05, span: 0.7, ease: 'inOut' }, c: { delay: 0.1, span: 0.7, ease: 'inOut' }, links: { delay: 0.55, span: 0.45 } },
    'expanded>collapsed': { links: { span: 0.3 }, a: { delay: 0.2, span: 0.7 }, b: { delay: 0.2, span: 0.7 }, c: { delay: 0.2, span: 0.7 }, header: { delay: 0.65, span: 0.35 } },
  },
}));
