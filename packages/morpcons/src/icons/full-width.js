/** @mc-source  Full Width: contained ↔ full — the centered content block stretches out between the frame's side edges as the outward arrows push it there. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'full-width',
  title: 'Full Width',
  category: 'layout',
  tier: 'paid',
  tags: ['full width', 'stretch', 'container', 'wide', 'layout', 'edge'],
  states: ['contained', 'full'],
  duration: 520,
  parts: {
    edges: { d: `${line(3, 4, 3, 20)} ${line(21, 4, 21, 20)}` },
    block: { d: rect(9, 7, 6, 10, 1.5), full: { d: rect(5.5, 7, 13, 10, 1.5) } },
    left: { d: poly([7, 10], [5.5, 12], [7, 14]), full: { d: poly([5.5, 10], [4, 12], [5.5, 14]), opacity: 0 } },
    right: { d: poly([17, 10], [18.5, 12], [17, 14]), full: { d: poly([18.5, 10], [20, 12], [18.5, 14]), opacity: 0 } },
  },
  transitions: {
    'contained>full': { left: { span: 0.5 }, right: { span: 0.5 }, block: { delay: 0.15, span: 0.85, ease: 'outBack' } },
    'full>contained': { block: { span: 0.6 }, left: { delay: 0.4, span: 0.6, ease: 'outBack' }, right: { delay: 0.4, span: 0.6, ease: 'outBack' } },
  },
}));
