/** @mc-source  Blob: idle ↔ morphing — the organic outline wobbles, its bulges flowing round the shape and then keep drifting. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob as blobPath, polar } from '../shapes.js';

const C = [12, 12];
const shape = (radii, turn) => blobPath(radii.map((r, i) => polar(...C, r, -90 + turn + (i * 360) / radii.length)));
const A = [8.5, 9.6, 7.4, 8.9, 9.8, 7.2, 8.8, 7.8];
const B = [7.6, 8.6, 9.8, 7.3, 8.7, 9.5, 7.4, 9.2];

export default registerMorpCon(defineMorpCon({
  name: 'blob',
  title: 'Blob',
  category: 'geometry',
  tier: 'paid',
  tags: ['blob', 'organic', 'fluid', 'shape', 'amoeba'],
  states: ['idle', 'morphing'],
  duration: 800,
  parts: {
    body: { d: shape(A, 0), origin: C, morphing: { d: shape(B, 0) } },
  },
  timing: {
    body: { span: 1, ease: 'spring' },
  },
  loops: {
    morphing: (t) => ({ body: { rotate: Math.sin(t / 700) * 14, scale: 1 + Math.sin(t / 430) * 0.035 } }),
  },
}));
