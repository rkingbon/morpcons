/** @mc-source  Squares fold: four tiles fold away one after another around the grid, then unfold in the same order. */
import { defineLoader, registerLoader } from '../loader.js';
import { rect } from '../shapes.js';

const clamp = (t) => Math.max(0, Math.min(1, t));
const inCubic = (t) => t * t * t;
const outQuad = (t) => 1 - (1 - t) * (1 - t);
const S = 5.6; // tile size (plus stroke ≈ 7.6 on screen)
const G = 2.6; // gap between tile paths
const A = 12 - G / 2 - S; // near edge of the first column / row
const B = 12 + G / 2;
// clockwise: each tile folds over the edge it shares with the next one
const tiles = [
  { x: A, y: A, hinge: 'right' },
  { x: B, y: A, hinge: 'bottom' },
  { x: B, y: B, hinge: 'left' },
  { x: A, y: B, hinge: 'top' },
];

// A tile squeezed to fraction k of its size toward its hinge.
function folded({ x, y, hinge }, k) {
  const d = S * k;
  if (hinge === 'right') return rect(x + S - d, y, d, S, 1.4);
  if (hinge === 'left') return rect(x, y, d, S, 1.4);
  if (hinge === 'bottom') return rect(x, y + S - d, S, d, 1.4);
  return rect(x, y, S, d, 1.4);
}

export default registerLoader(defineLoader({
  name: 'squares-fold',
  title: 'Folding squares',
  category: 'shapes',
  tier: 'paid',
  tags: ['squares', 'grid', 'fold', 'tiles', 'cube', 'sequence', 'loading'],
  duration: 2400,
  still: 0.16,
  parts: Object.fromEntries(tiles.map((t, i) => [`q${i}`, { d: folded(t, 1), fill: 1 }])),
  frame(p) {
    const out = {};
    tiles.forEach((t, i) => {
      const away = inCubic(clamp((p - 0.04 - i * 0.1) / 0.18));
      const back = outQuad(clamp((p - 0.54 - i * 0.1) / 0.18));
      const k = 1 - away + back;
      // fold flat (a sliver), and fade the sliver out as it goes edge-on
      out[`q${i}`] = { d: folded(t, Math.max(0.0, k)), opacity: clamp(k * 1.5) };
    });
    return out;
  },
}));
