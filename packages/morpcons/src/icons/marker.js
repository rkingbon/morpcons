/** @mc-source  Marker: capped ↔ uncapped — the cap pops up and away, and the bare tip leaves a fresh squiggle beside the pen. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'marker',
  title: 'Marker',
  category: 'creative',
  tier: 'paid',
  tags: ['marker', 'highlighter', 'pen', 'draw'],
  states: ['capped', 'uncapped'],
  duration: 560,
  parts: {
    body: { d: rect(11, 9, 7, 12, 1.5) },
    tip: { d: polygon([12.5, 9], [16.5, 9], [15.5, 5.5], [13.5, 5.5]), opacity: 0, uncapped: { opacity: 1 } },
    cap: { d: rect(10.5, 3, 8, 8, 1.5), origin: [14.5, 7], uncapped: { y: -2, x: 3, rotate: 25, opacity: 0 } },
    stroke: { d: 'M 3 21 C 3 16 7.5 17 7 12.5 C 6.6 9.5 4 9 4 6', draw: 0, uncapped: { draw: 1 } },
  },
  transitions: {
    'capped>uncapped': {
      cap: { span: 0.5, ease: 'out' },
      tip: { span: 0.2 },
      stroke: { delay: 0.4, span: 0.6, ease: 'inOut' },
    },
    'uncapped>capped': {
      stroke: { span: 0.45 },
      cap: { delay: 0.3, span: 0.7, ease: 'outBack' },
      tip: { delay: 0.8, span: 0.2 },
    },
  },
}));
