/** @mc-source  Face Blur: sharp ↔ blurred — the face outline breaks into a 3×3 grid of soft, pixelated squares. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, polar } from '../shapes.js';

const C = [12, 12];
const R = 9;
// a thin piece of outline: 4 points along the curve, walked out and back so the blob reads as a stroke
const strip = (pts) => blob([[...pts[0], 0], pts[1], pts[2], [...pts[3], 0], pts[2], pts[1]]);
const arcPiece = (a0) => strip([0, 1, 2, 3].map((i) => polar(C[0], C[1], R, a0 + i * 15)));
const S = 1.6; // half side of a mosaic tile
const tile = (x, y, k = 0.35) =>
  blob([[x - S, y - S, k], [x, y - S, 1], [x + S, y - S, k], [x + S, y + S, k], [x, y + S, 1], [x - S, y + S, k]]);
const G = [5.5, 12, 18.5];
const CELLS = [[1, 0], [2, 0], [2, 1], [2, 2], [1, 2], [0, 2], [0, 1], [0, 0]]; // clockwise from top
const OP = [1, 0.45, 0.8, 0.35, 0.9, 0.5, 0.75, 0.4];

const parts = {};
CELLS.forEach(([cx, cy], i) => {
  parts[`p${i}`] = {
    d: arcPiece(-112.5 + i * 45),
    blurred: { d: tile(G[cx], G[cy]), fill: 1, opacity: OP[i] },
  };
});
const smile = strip([[8.5, 14], [10.5, 15.8], [13.5, 15.8], [15.5, 14]]);

export default registerMorpCon(defineMorpCon({
  name: 'face-blur',
  title: 'Face Blur',
  category: 'privacy',
  tier: 'paid',
  tags: ['blur face', 'pixelate', 'anonymize', 'photo privacy', 'censor', 'redact'],
  states: ['sharp', 'blurred'],
  duration: 680,
  parts: {
    ...parts,
    mid: { d: smile, blurred: { d: tile(12, 12), fill: 1, opacity: 0.65 } },
    eyes: { d: `${circle(9, 9.5, 0.4)} ${circle(15, 9.5, 0.4)}`, blurred: { opacity: 0 } },
  },
  timing: Object.fromEntries([...Object.keys(parts), 'mid'].map((k, i) => [k, { delay: (i % 3) * 0.08, span: 0.75, ease: 'inOut' }])),
}));
