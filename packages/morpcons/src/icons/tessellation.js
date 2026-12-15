/** @mc-source  Tessellation: single ↔ tiled — one hexagon shrinks to a cell and copies outward into a honeycomb of touching tiles. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polar, polygon } from '../shapes.js';

const R = 3.75; // tile radius in the honeycomb
const hex = (cx, cy, r) => polygon(...Array.from({ length: 6 }, (_, i) => polar(cx, cy, r, i * 60)));
const D = Math.sqrt(3) * R;

const parts = {
  core: { d: hex(12, 12, 8.5), tiled: { d: hex(12, 12, R) } },
};
const timing = { core: { span: 0.55, ease: 'inOut' } };
for (let i = 0; i < 6; i++) {
  const [x, y] = polar(12, 12, D, 30 + i * 60);
  parts[`t${i}`] = { d: hex(x, y, R), origin: [12, 12], scale: 0, opacity: 0, tiled: { scale: 1, opacity: 1 } };
  timing[`t${i}`] = { delay: 0.25 + i * 0.05, span: 0.45, ease: 'outBack' };
}

export default registerMorpCon(defineMorpCon({
  name: 'tessellation',
  title: 'Tessellation',
  category: 'geometry',
  tier: 'paid',
  tags: ['tessellation', 'tiles', 'pattern', 'honeycomb', 'repeat'],
  states: ['single', 'tiled'],
  duration: 820,
  parts,
  timing,
  transitions: {
    'tiled>single': {
      core: { delay: 0.35, span: 0.6 },
      ...Object.fromEntries(Array.from({ length: 6 }, (_, i) => [`t${i}`, { delay: i * 0.04, span: 0.45, ease: 'in' }])),
    },
  },
}));
