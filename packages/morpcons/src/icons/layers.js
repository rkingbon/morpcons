/** @mc-source  Layers stacked ↔ expanded — the sheets flatten and fan apart, top layer leading. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, polygon } from '../shapes.js';

// top: rhombus with side corners at y = s, height 2h. Lower layers are the visible front edge (a V).
const top = (s, h) => polygon([12, s - h], [21, s], [12, s + h], [3, s]);
const edge = (s, h) => poly([3, s], [12, s + h], [21, s]);

export default registerMorpCon(defineMorpCon({
  name: 'layers',
  title: 'Layers',
  category: 'creative',
  tier: 'paid',
  tags: ['layers', 'stack', 'levels', 'arrange', 'depth', 'expand', 'sheets', 'z-index'],
  states: ['stacked', 'expanded'],
  duration: 520,
  parts: {
    top: { d: top(8.5, 4.5), expanded: { d: top(6, 3) } },
    mid: { d: edge(12.5, 4.5), expanded: { d: edge(12, 3) } },
    bottom: { d: edge(16.5, 4.5), expanded: { d: edge(18, 3) } },
  },
  transitions: {
    'stacked>expanded': {
      top: { ease: 'outBack', span: 0.8 },
      mid: { delay: 0.08, span: 0.8, ease: 'outBack' },
      bottom: { delay: 0.16, span: 0.84, ease: 'outBack' },
    },
    'expanded>stacked': {
      bottom: { ease: 'outBack', span: 0.8 },
      mid: { delay: 0.08, span: 0.8, ease: 'outBack' },
      top: { delay: 0.16, span: 0.84, ease: 'outBack' },
    },
  },
}));
