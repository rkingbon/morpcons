/** @mc-source  Table of Contents: collapsed ↔ expanded — the chevron turns down and the single entry fans out into indented rows, each with its page dot. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const ROWS = [
  { y: 10, a: 8 },
  { y: 15, a: 11 },
  { y: 20, a: 11 },
];
const parts = {
  head: { d: line(3, 4, 15, 4) },
  chev: { d: poly([3.5, 8], [5.5, 10], [3.5, 12]), origin: [4.5, 10], expanded: { rotate: 90 } },
};
ROWS.forEach(({ y, a }, i) => {
  const hide = i ? { opacity: 0 } : {};
  const show = i ? { opacity: 1 } : {};
  parts[`r${i}`] = { d: line(8, 10, 16, 10), ...hide, expanded: { d: line(a, y, 16, y), ...show } };
  parts[`n${i}`] = { d: circle(20, 10, 0.25), ...hide, expanded: { d: circle(20, y, 0.25), ...show } };
});

export default registerMorpCon(defineMorpCon({
  name: 'toc',
  title: 'Table of Contents',
  category: 'text',
  tier: 'paid',
  tags: ['table of contents', 'toc', 'outline', 'chapters', 'index', 'navigation'],
  states: ['collapsed', 'expanded'],
  duration: 560,
  parts,
  timing: {
    chev: { span: 0.5, ease: 'outBack' },
    r1: { delay: 0.15, span: 0.7, ease: 'outBack' },
    n1: { delay: 0.15, span: 0.7, ease: 'outBack' },
    r2: { delay: 0.25, span: 0.75, ease: 'outBack' },
    n2: { delay: 0.25, span: 0.75, ease: 'outBack' },
  },
  transitions: {
    'expanded>collapsed': {
      r1: { delay: 0, span: 0.6, ease: 'inOut' }, n1: { delay: 0, span: 0.6, ease: 'inOut' },
      r2: { delay: 0, span: 0.6, ease: 'inOut' }, n2: { delay: 0, span: 0.6, ease: 'inOut' },
      chev: { delay: 0.4, span: 0.6 },
    },
  },
}));
