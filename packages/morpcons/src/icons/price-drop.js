/** @mc-source  Price Drop: idle ↔ dropped — the price tag slides down beside a lengthening arrow and bounces to a stop. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, polygon } from '../shapes.js';

const fall = { dropped: { y: 8.5 } };

export default registerMorpCon(defineMorpCon({
  name: 'price-drop',
  title: 'Price Drop',
  category: 'retail',
  tier: 'paid',
  tags: ['price drop', 'cheaper', 'reduced', 'markdown', 'deal'],
  states: ['idle', 'dropped'],
  duration: 680,
  parts: {
    tag: { d: polygon([2.5, 8], [6, 4.5], [14, 4.5], [14, 11.5], [6, 11.5]), origin: [6.5, 8], ...fall },
    hole: { d: circle(6.6, 8, 0.4), fill: 1, ...fall },
    shaft: { d: line(19, 3, 19, 11), dropped: { d: line(19, 3, 19, 20) } },
    head: { d: poly([16, 8], [19, 11], [22, 8]), ...fall },
  },
  timing: {
    shaft: { span: 0.6, ease: 'inOut' },
    head: { span: 0.6, ease: 'inOut' },
    tag: { delay: 0.15, span: 0.85, ease: 'spring' },
    hole: { delay: 0.15, span: 0.85, ease: 'spring' },
  },
  transitions: {
    'dropped>idle': { tag: { delay: 0, span: 0.6, ease: 'inOut' }, hole: { delay: 0, span: 0.6, ease: 'inOut' } },
  },
}));
