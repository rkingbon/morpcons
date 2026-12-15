/** @mc-source  Isometric: flat ↔ isometric — the square turns and squashes into an isometric diamond, then its side faces drop down into a slab. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, polygon } from '../shapes.js';

// flat square corners TL, TR, BR, BL  →  iso top, right, bottom, left
const SQ = [[6, 6], [18, 6], [18, 18], [6, 18]];
const ISO = [[12, 5.4], [20, 10], [12, 14.6], [4, 10]];
const H = 5;
const down = ([x, y]) => [x, y + H];
const edge = (i) => ({
  d: line(...SQ[i], ...SQ[i]),
  opacity: 0,
  isometric: { d: line(...ISO[i], ...down(ISO[i])), opacity: 1 },
});

export default registerMorpCon(defineMorpCon({
  name: 'isometric',
  title: 'Isometric',
  category: 'geometry',
  tier: 'paid',
  tags: ['isometric', '3d', 'projection', 'axonometric', 'grid'],
  states: ['flat', 'isometric'],
  duration: 760,
  parts: {
    top: { d: polygon(...SQ), isometric: { d: polygon(...ISO) } },
    eL: edge(3),
    eM: edge(2),
    eR: edge(1),
    bottom: { d: poly(SQ[3], SQ[2], SQ[1]), opacity: 0, isometric: { d: poly(down(ISO[3]), down(ISO[2]), down(ISO[1])), opacity: 1 } },
  },
  timing: {
    top: { span: 0.6, ease: 'inOut' },
    eL: { delay: 0.5, span: 0.5, ease: 'outBack' },
    eM: { delay: 0.5, span: 0.5, ease: 'outBack' },
    eR: { delay: 0.5, span: 0.5, ease: 'outBack' },
    bottom: { delay: 0.5, span: 0.5, ease: 'outBack' },
  },
  transitions: {
    'isometric>flat': {
      eL: { delay: 0, span: 0.4, ease: 'in' }, eM: { delay: 0, span: 0.4, ease: 'in' }, eR: { delay: 0, span: 0.4, ease: 'in' },
      bottom: { delay: 0, span: 0.4, ease: 'in' }, top: { delay: 0.35, span: 0.65 },
    },
  },
}));
