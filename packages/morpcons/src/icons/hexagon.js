/** @mc-source  Hexagon: outline ↔ filled — the six edges ripple outward one after another while the cell fills from the centre. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polar, polygon } from '../shapes.js';

const V = Array.from({ length: 6 }, (_, i) => polar(12, 12, 9.5, -90 + i * 60));
const edge = (i) => ({ d: line(...V[i], ...V[(i + 1) % 6]), origin: [12, 12] });
const parts = {
  fillCell: { d: polygon(...V), origin: [12, 12], fill: 1, opacity: 0, scale: 0, filled: { opacity: 1, scale: 1 } },
};
const timing = { fillCell: { delay: 0.2, span: 0.75, ease: 'outBack' } };
for (let i = 0; i < 6; i++) {
  parts[`e${i}`] = edge(i);
  timing[`e${i}`] = { delay: i * 0.08, span: 0.5, pop: 0.09 };
}

export default registerMorpCon(defineMorpCon({
  name: 'hexagon',
  title: 'Hexagon',
  category: 'geometry',
  tier: 'free',
  tags: ['hexagon', 'six sides', 'honeycomb', 'polygon', 'cell'],
  states: ['outline', 'filled'],
  duration: 640,
  parts,
  timing,
  transitions: {
    'filled>outline': { fillCell: { delay: 0, span: 0.6, ease: 'inOut' } },
  },
}));
