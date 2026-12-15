/** @mc-source  Vertices: hidden ↔ shown — dots pop onto each corner of the polygon in turn. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, polygon } from '../shapes.js';

const P = [[5, 7], [17, 4], [20, 16], [8, 20]];
const parts = { shape: { d: polygon(...P) } };
const timing = {};
P.forEach((p, i) => {
  parts[`v${i}`] = { d: circle(...p, 2), fill: 1, origin: p, opacity: 0, scale: 0, shown: { opacity: 1, scale: 1 } };
  timing[`v${i}`] = { delay: i * 0.15, span: 0.5, ease: 'outBack' };
});

export default registerMorpCon(defineMorpCon({
  name: 'vertices',
  title: 'Vertices',
  category: 'geometry',
  tier: 'paid',
  tags: ['vertices', 'corners', 'points', 'nodes', 'polygon'],
  states: ['hidden', 'shown'],
  duration: 680,
  parts,
  timing,
}));
